import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Boxes,
  CheckCircle2,
  Eye,
  Image,
  PackageCheck,
  Search,
  Store,
  X,
} from 'lucide-react'
import MetricCard from '../components/dashboard/MetricCard'
import PageHeader from '../components/common/PageHeader'
import {
  acquisitions,
  articleFulfillments,
  articles,
  saleLots,
  type Article,
  type ArticleStatus,
  type ArticlePaymentStatus,
  type DeliveryStatus,
} from '../data/mockData'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const statusLabels: Record<ArticleStatus, string> = {
  disponible: 'Disponible',
  reservado: 'Reservado',
  vendido: 'Vendido',
  publicado: 'Publicado',
  en_subasta: 'En subasta',
}

const statusTones: Record<ArticleStatus, string> = {
  disponible: 'available',
  reservado: 'reserved',
  vendido: 'sold',
  publicado: 'published',
  en_subasta: 'auction',
}

const statusNotes: Record<ArticleStatus, string> = {
  disponible: 'Pieza disponible para incorporar a una próxima propuesta comercial.',
  reservado: 'Pieza reservada. Confirmar la operación antes de modificar su disponibilidad.',
  vendido: 'Operación finalizada; el artículo permanece en el historial patrimonial.',
  publicado: 'Pieza publicada y visible dentro de la oferta comercial.',
  en_subasta: 'Artículo incluido en una subasta activa o programada.',
}

function getPublishedPrice(article: Article) {
  const lot = saleLots.find((item) => item.articleIds.includes(article.id))
  if (!lot) return null

  const lotArticles = articles.filter((item) => lot.articleIds.includes(item.id))
  const estimatedTotal = lotArticles.reduce((total, item) => total + item.estimatedValue, 0)
  return estimatedTotal === 0
    ? lot.publishedPrice / lotArticles.length
    : lot.publishedPrice * (article.estimatedValue / estimatedTotal)
}

export default function Articulos() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'todos' | ArticleStatus>('todos')
  const [acquisitionId, setAcquisitionId] = useState(searchParams.get('adquisicion') ?? 'todos')
  const [deliveryStatus, setDeliveryStatus] = useState<'todos' | DeliveryStatus>('todos')
  const [paymentStatus, setPaymentStatus] = useState<'todos' | ArticlePaymentStatus>('todos')
  const [selected, setSelected] = useState<Article | null>(null)

  const rows = useMemo(() => articles.map((article) => ({
    article,
    acquisition: acquisitions.find((item) => item.id === article.acquisitionId),
    publishedPrice: getPublishedPrice(article),
    fulfillment: articleFulfillments.find((item) => item.articleId === article.id),
  })), [])

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('es')
    return rows.filter(({ article, fulfillment }) => {
      const matchesQuery = !normalizedQuery
        || article.name.toLocaleLowerCase('es').includes(normalizedQuery)
        || article.code.toLocaleLowerCase('es').includes(normalizedQuery)
      return matchesQuery
        && (status === 'todos' || article.status === status)
        && (acquisitionId === 'todos' || article.acquisitionId === acquisitionId)
        && (deliveryStatus === 'todos' || fulfillment?.deliveryStatus === deliveryStatus)
        && (paymentStatus === 'todos' || fulfillment?.paymentStatus === paymentStatus)
    })
  }, [acquisitionId, deliveryStatus, paymentStatus, query, rows, status])

  const selectedRow = rows.find(({ article }) => article.id === selected?.id)
  const activeInventoryCount = articles.filter((article) =>
    ['disponible', 'publicado', 'reservado'].includes(article.status)
    || (article.status === 'vendido' && articleFulfillments.find((item) => item.articleId === article.id)?.deliveryStatus !== 'entregado'),
  ).length
  const publishedCount = articles.filter((article) => article.status === 'publicado').length
  const soldCount = articles.filter((article) => article.status === 'vendido').length

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [selected])

  return (
    <div className="dashboard">
      <PageHeader
        eyebrow="Inventario patrimonial"
        title="Artículos"
        description="Control centralizado de piezas, valuaciones y estado comercial."
      />

      <section className="metrics-grid acquisitions-metrics">
        <MetricCard icon={Boxes} label="Total de artículos" value={String(articles.length)} detail="Piezas registradas en inventario" />
        <MetricCard icon={PackageCheck} label="Inventario activo" value={String(activeInventoryCount)} detail="Piezas aún en posesión" tone="green" />
        <MetricCard icon={Store} label="Artículos publicados" value={String(publishedCount)} detail="Visibles en la oferta comercial" tone="gold" />
        <MetricCard icon={CheckCircle2} label="Artículos vendidos" value={String(soldCount)} detail={`${Math.round((soldCount / articles.length) * 100)}% del inventario total`} tone="green" />
      </section>

      <section className="dashboard-section acquisitions-section">
        <div className="section-heading articles-heading">
          <div>
            <p className="eyebrow">Catálogo interno</p>
            <h2>Inventario de artículos</h2>
          </div>
          <span className="section-heading__meta">{filteredRows.length} de {articles.length} artículos</span>
        </div>

        <div className="articles-toolbar">
          <label className="articles-search">
            <Search size={17} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nombre o código..."
              aria-label="Buscar artículos por nombre o código"
            />
          </label>
          <label className="articles-filter">
            <span>Estado</span>
            <select value={status} onChange={(event) => setStatus(event.target.value as 'todos' | ArticleStatus)} aria-label="Filtrar por estado">
              <option value="todos">Todos los estados</option>
              {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="articles-filter"><span>Adquisición</span><select value={acquisitionId} onChange={(event) => setAcquisitionId(event.target.value)}><option value="todos">Todas</option>{acquisitions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <label className="articles-filter"><span>Entrega</span><select value={deliveryStatus} onChange={(event) => setDeliveryStatus(event.target.value as 'todos' | DeliveryStatus)}><option value="todos">Todas</option><option value="pendiente">Pendiente</option><option value="coordinado">Coordinado</option><option value="entregado">Entregado</option></select></label>
          <label className="articles-filter"><span>Pago</span><select value={paymentStatus} onChange={(event) => setPaymentStatus(event.target.value as 'todos' | ArticlePaymentStatus)}><option value="todos">Todos</option><option value="pagado">Pagado</option><option value="impago">Impago</option><option value="saldo_pendiente">Saldo pendiente</option></select></label>
        </div>

        <div className="acquisitions-table-wrap">
          <table className="acquisitions-table articles-table">
            <thead>
              <tr>
                <th>Código</th><th>Foto</th><th>Nombre</th><th>Categoría</th>
                <th>Adquisición</th><th>Valor estimado</th><th>Precio publicado</th>
                <th>Ubicación</th><th>Estado</th><th>Entrega</th><th>Pago</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map(({ article, acquisition, publishedPrice, fulfillment }) => (
                <tr key={article.id} onClick={() => setSelected(article)} tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && setSelected(article)}>
                  <td><span className="acquisition-code">{article.code}</span></td>
                  <td><img className="article-thumbnail" src={article.imageUrl} alt="" /></td>
                  <td><strong>{article.name}</strong></td>
                  <td>{article.category}</td>
                  <td>{acquisition?.name ?? 'Sin asignar'}</td>
                  <td>{money.format(article.estimatedValue)}</td>
                  <td>{publishedPrice === null ? <span className="not-published">Sin publicar</span> : money.format(publishedPrice)}</td>
                  <td>{article.location}</td>
                  <td><span className={`article-status article-status--${statusTones[article.status]}`}>{statusLabels[article.status]}</span></td>
                  <td>{fulfillment ? fulfillment.deliveryStatus : '—'}</td>
                  <td>{fulfillment ? fulfillment.paymentStatus.replace('_', ' ') : '—'}</td>
                  <td><button className="table-action" onClick={(event) => { event.stopPropagation(); setSelected(article) }} aria-label={`Ver detalle de ${article.name}`}><Eye size={17} /></button></td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr className="articles-empty-row">
                  <td colSpan={12}><Search size={22} /><strong>No encontramos artículos</strong><span>Probá con otros filtros.</span></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="table-hint">Seleccioná una fila para consultar la ficha completa del artículo.</p>
      </section>

      {selected && selectedRow && (
        <>
          <button className="detail-backdrop" onClick={() => setSelected(null)} aria-label="Cerrar detalle" />
          <aside className="acquisition-detail article-detail" aria-label={`Detalle de ${selected.name}`} aria-modal="true" role="dialog">
            <header>
              <div><p className="eyebrow">Ficha de artículo</p><h2>{selected.name}</h2><span>{selected.code}</span></div>
              <button onClick={() => setSelected(null)} aria-label="Cerrar panel"><X size={21} /></button>
            </header>
            <div className="article-detail__image">
              <img src={selected.imageUrl} alt={selected.name} />
              <span><Image size={15} /> {selected.category}</span>
            </div>
            <div className="detail-status">
              <span className={`article-status article-status--${statusTones[selected.status]}`}>{statusLabels[selected.status]}</span>
              <span>{selected.location}</span>
            </div>
            <section className="article-description">
              <p className="eyebrow">Descripción</p>
              <p>{selected.description}</p>
            </section>
            <dl className="detail-grid article-values">
              <div><dt>Costo imputado</dt><dd>{money.format(selected.imputedCost)}</dd></div>
              <div><dt>Valor estimado</dt><dd>{money.format(selected.estimatedValue)}</dd></div>
              <div><dt>Precio sugerido</dt><dd>{money.format(selected.estimatedValue)}</dd></div>
              <div><dt>Precio publicado</dt><dd>{selectedRow.publishedPrice === null ? '—' : money.format(selectedRow.publishedPrice)}</dd></div>
            </dl>
            <dl className="detail-list">
              <div><dt>Adquisición de origen</dt><dd>{selectedRow.acquisition?.name ?? 'Sin asignar'}</dd></div>
              <div><dt>Código de adquisición</dt><dd>{selectedRow.acquisition?.code ?? '—'}</dd></div>
              <div><dt>Ubicación</dt><dd>{selected.location}</dd></div>
              <div><dt>Estado</dt><dd>{statusLabels[selected.status]}</dd></div>
              {selectedRow.fulfillment && <><div><dt>Estado de entrega</dt><dd>{selectedRow.fulfillment.deliveryStatus}</dd></div><div><dt>Estado de pago</dt><dd>{selectedRow.fulfillment.paymentStatus.replace('_', ' ')}</dd></div><div><dt>Condiciones de entrega</dt><dd>{selectedRow.fulfillment.deliveryConditions}</dd></div></>}
            </dl>
            <div className="detail-note article-notes"><PackageCheck size={18} /><p><strong>Notas</strong><span>{statusNotes[selected.status]}</span></p></div>
          </aside>
        </>
      )}
    </div>
  )
}
