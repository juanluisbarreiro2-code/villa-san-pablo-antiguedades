import { useEffect, useMemo, useState } from 'react'
import {
  Boxes,
  CircleDollarSign,
  Eye,
  Gavel,
  Search,
  Plus,
  Pencil,
  Save,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import MetricCard from '../components/dashboard/MetricCard'
import PageHeader from '../components/common/PageHeader'
import {
  acquisitions,
  articles,
  auctions,
  saleLots,
  type SaleLot,
  type SaleLotMode,
  type SaleLotStatus,
} from '../data/mockData'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const modeLabels: Record<SaleLotMode, string> = {
  venta_directa: 'Venta directa',
  subasta: 'Subasta',
}

const statusLabels: Record<SaleLotStatus, string> = {
  borrador: 'Borrador',
  publicado: 'Publicado',
  en_subasta: 'En subasta',
  vendido: 'Vendido',
  retirado: 'Retirado',
}

const statusTones: Record<SaleLotStatus, string> = {
  borrador: 'draft',
  publicado: 'published',
  en_subasta: 'auction',
  vendido: 'sold',
  retirado: 'retired',
}

function getRecommendation(lot: SaleLot) {
  if (lot.status === 'vendido') return 'Lote vendido. Conservar su composición como referencia para futuras curadurías.'
  if (lot.status === 'en_subasta') return 'Monitorear la actividad de ofertas y sostener la difusión hasta el cierre.'
  if (lot.mode === 'subasta') return 'Reforzar la comunicación previa para incrementar el alcance y la competencia de ofertas.'
  if (lot.status === 'borrador') return 'Revisar valuaciones y completar la ficha antes de publicar el lote.'
  return 'Mantener el lote visible y revisar periódicamente su precio frente al interés comercial.'
}

export default function Lotes() {
  const [lotsData, setLotsData] = useState<SaleLot[]>(saleLots)
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState<'todos' | SaleLotMode>('todos')
  const [status, setStatus] = useState<'todos' | SaleLotStatus>('todos')
  const [selected, setSelected] = useState<SaleLot | null>(null)
  const [editing, setEditing] = useState<SaleLot | null>(null)
  const [articleSearch, setArticleSearch] = useState('')

  const rows = useMemo(() => lotsData.map((lot) => {
    const includedArticles = articles.filter((article) => lot.articleIds.includes(article.id))
    return {
      lot,
      includedArticles,
      auction: auctions.find((auction) => auction.id === lot.auctionId),
      estimatedValue: includedArticles.reduce((total, article) => total + article.estimatedValue, 0),
    }
  }), [lotsData])

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('es')
    return rows.filter(({ lot }) => {
      const matchesQuery = !normalizedQuery
        || lot.title.toLocaleLowerCase('es').includes(normalizedQuery)
        || lot.code.toLocaleLowerCase('es').includes(normalizedQuery)
      const matchesMode = mode === 'todos' || lot.mode === mode
      const matchesStatus = status === 'todos' || lot.status === status
      return matchesQuery && matchesMode && matchesStatus
    })
  }, [mode, query, rows, status])

  const selectedRow = rows.find(({ lot }) => lot.id === selected?.id)
  const directCount = lotsData.filter((lot) => lot.mode === 'venta_directa').length
  const auctionCount = lotsData.filter((lot) => lot.mode === 'subasta').length
  const totalEstimatedValue = rows.reduce((total, row) => total + row.estimatedValue, 0)

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [selected])

  const openCreate = () => { setArticleSearch(''); setEditing({ id: `lot-local-${Date.now()}`, code: `LOT-2026-${String(lotsData.length + 1).padStart(3, '0')}`, title: '', articleIds: [], mode: 'venta_directa', basePrice: 0, publishedPrice: 0, status: 'borrador' }) }
  const saveLot = (event: React.FormEvent) => {
    event.preventDefault()
    if (!editing) return
    setLotsData((current) => current.some((lot) => lot.id === editing.id) ? current.map((lot) => lot.id === editing.id ? editing : lot) : [...current, editing])
    setSelected((current) => current?.id === editing.id ? editing : current)
    setEditing(null)
  }

  return (
    <div className="dashboard">
      <PageHeader
        eyebrow="Estrategia comercial"
        title="Lotes"
        description="Organización y seguimiento de piezas agrupadas para su comercialización."
        action={<button className="button" onClick={openCreate}><Plus size={17} /> Crear lote</button>}
      />

      <section className="metrics-grid acquisitions-metrics">
        <MetricCard icon={Boxes} label="Total de lotes" value={String(lotsData.length)} detail="Lotes de venta registrados" />
        <MetricCard icon={ShoppingBag} label="Lotes de venta directa" value={String(directCount)} detail={`${Math.round((directCount / lotsData.length) * 100)}% de la cartera`} tone="green" />
        <MetricCard icon={Gavel} label="Lotes de subasta" value={String(auctionCount)} detail="Asociados a eventos de subasta" tone="gold" />
        <MetricCard icon={CircleDollarSign} label="Valor estimado total" value={money.format(totalEstimatedValue)} detail="Valuación de los artículos incluidos" tone="gold" />
      </section>

      <section className="dashboard-section acquisitions-section">
        <div className="section-heading articles-heading">
          <div>
            <p className="eyebrow">Cartera comercial</p>
            <h2>Lotes de venta</h2>
          </div>
          <span className="section-heading__meta">{filteredRows.length} de {lotsData.length} lotes</span>
        </div>

        <div className="articles-toolbar lots-toolbar">
          <label className="articles-search">
            <Search size={17} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por título o código..."
              aria-label="Buscar lotes por título o código"
            />
          </label>
          <label className="articles-filter">
            <span>Modalidad</span>
            <select value={mode} onChange={(event) => setMode(event.target.value as 'todos' | SaleLotMode)} aria-label="Filtrar por modalidad">
              <option value="todos">Todas</option>
              <option value="venta_directa">Venta directa</option>
              <option value="subasta">Subasta</option>
            </select>
          </label>
          <label className="articles-filter">
            <span>Estado</span>
            <select value={status} onChange={(event) => setStatus(event.target.value as 'todos' | SaleLotStatus)} aria-label="Filtrar por estado">
              <option value="todos">Todos</option>
              {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>

        <div className="acquisitions-table-wrap">
          <table className="acquisitions-table lots-table">
            <thead>
              <tr>
                <th>Código</th><th>Título</th><th>Artículos incluidos</th><th>Modalidad</th>
                <th>Precio base</th><th>Precio publicado</th><th>Estado</th><th>Subasta</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map(({ lot, includedArticles, auction }) => (
                <tr key={lot.id} onClick={() => setSelected(lot)} tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && setSelected(lot)}>
                  <td><span className="acquisition-code">{lot.code}</span></td>
                  <td><strong>{lot.title}</strong></td>
                  <td><span className="lot-article-count"><Boxes size={14} /> {includedArticles.length} artículos</span></td>
                  <td><span className={`lot-mode lot-mode--${lot.mode}`}>{modeLabels[lot.mode]}</span></td>
                  <td>{money.format(lot.basePrice)}</td>
                  <td>{money.format(lot.publishedPrice)}</td>
                  <td><span className={`article-status article-status--${statusTones[lot.status]}`}>{statusLabels[lot.status]}</span></td>
                  <td>{auction ? <span className="auction-name"><Gavel size={13} /> {auction.title}</span> : <span className="not-published">No aplica</span>}</td>
                  <td><div className="row-actions"><button className="table-action" onClick={(event) => { event.stopPropagation(); setSelected(lot) }} aria-label={`Ver detalle de ${lot.title}`}><Eye size={17} /></button><button className="table-action" onClick={(event) => { event.stopPropagation(); setArticleSearch(''); setEditing(lot) }} aria-label={`Editar ${lot.title}`}><Pencil size={16} /></button></div></td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr className="articles-empty-row">
                  <td colSpan={9}><Search size={22} /><strong>No encontramos lotes</strong><span>Probá con otros criterios de búsqueda.</span></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="table-hint">Seleccioná una fila para consultar la composición completa del lote.</p>
      </section>

      {selected && selectedRow && (
        <>
          <button className="detail-backdrop" onClick={() => setSelected(null)} aria-label="Cerrar detalle" />
          <aside className="acquisition-detail lot-detail" aria-label={`Detalle de ${selected.title}`} aria-modal="true" role="dialog">
            <header>
              <div><p className="eyebrow">Ficha de lote</p><h2>{selected.title}</h2><span>{selected.code}</span></div>
              <button onClick={() => setSelected(null)} aria-label="Cerrar panel"><X size={21} /></button>
            </header>
            <div className="detail-status">
              <span className={`article-status article-status--${statusTones[selected.status]}`}>{statusLabels[selected.status]}</span>
              <span className={`lot-mode lot-mode--${selected.mode}`}>{modeLabels[selected.mode]}</span>
            </div>
            <dl className="detail-grid">
              <div><dt>Precio base</dt><dd>{money.format(selected.basePrice)}</dd></div>
              <div><dt>Precio publicado</dt><dd>{money.format(selected.publishedPrice)}</dd></div>
              <div><dt>Artículos</dt><dd>{selectedRow.includedArticles.length}</dd></div>
              <div><dt>Valor estimado</dt><dd>{money.format(selectedRow.estimatedValue)}</dd></div>
            </dl>

            <section className="lot-contents">
              <div className="lot-contents__heading"><div><p className="eyebrow">Composición</p><h3>Artículos incluidos</h3></div><span>{selectedRow.includedArticles.length}</span></div>
              <div className="lot-article-list">
                {selectedRow.includedArticles.map((article) => {
                  const acquisition = acquisitions.find((item) => item.id === article.acquisitionId)
                  return (
                    <article key={article.id}>
                      <img src={article.imageUrl} alt="" />
                      <div><strong>{article.name}</strong><span>{article.code} · {article.category}</span><small>Origen: {acquisition?.name ?? 'Sin asignar'}</small></div>
                      <b>{money.format(article.estimatedValue)}</b>
                    </article>
                  )
                })}
              </div>
            </section>

            <dl className="detail-list">
              <div><dt>Código del lote</dt><dd>{selected.code}</dd></div>
              <div><dt>Modalidad</dt><dd>{modeLabels[selected.mode]}</dd></div>
              <div><dt>Estado</dt><dd>{statusLabels[selected.status]}</dd></div>
              <div><dt>Subasta relacionada</dt><dd>{selectedRow.auction?.title ?? 'No aplica'}</dd></div>
            </dl>
            <div className="detail-note lot-recommendation"><Sparkles size={18} /><p><strong>Recomendación</strong><span>{getRecommendation(selected)}</span></p></div>
            <button className="button detail-primary-action" onClick={() => { setArticleSearch(''); setEditing(selected) }}><Pencil size={16} /> Editar lote</button>
          </aside>
        </>
      )}

      {editing && (
        <>
          <button className="detail-backdrop" onClick={() => setEditing(null)} aria-label="Cerrar formulario" />
          <aside className="acquisition-detail editor-panel" role="dialog" aria-modal="true">
            <header><div><p className="eyebrow">Gestión de lotes</p><h2>{lotsData.some((lot) => lot.id === editing.id) ? 'Editar lote' : 'Crear lote'}</h2></div><button onClick={() => setEditing(null)} aria-label="Cerrar"><X size={21} /></button></header>
            <form className="entity-form" onSubmit={saveLot}>
              <label>Código<input value={editing.code} onChange={(event) => setEditing({ ...editing, code: event.target.value })} required /></label>
              <label>Título<input value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} required /></label>
              <div className="form-grid"><label>Modalidad<select value={editing.mode} onChange={(event) => setEditing({ ...editing, mode: event.target.value as SaleLotMode })}><option value="venta_directa">Venta directa</option><option value="subasta">Subasta</option></select></label><label>Estado<select value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value as SaleLotStatus })}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
              <div className="form-grid"><label>Precio base<input type="text" inputMode="decimal" value={editing.basePrice || ''} onChange={(event) => setEditing({ ...editing, basePrice: Number(event.target.value.replace(/[^\d.,]/g, '').replace(',', '.')) || 0 })} placeholder="0" /></label><label>Precio publicado<input type="text" inputMode="decimal" value={editing.publishedPrice || ''} onChange={(event) => setEditing({ ...editing, publishedPrice: Number(event.target.value.replace(/[^\d.,]/g, '').replace(',', '.')) || 0 })} placeholder="0" /></label></div>
              <fieldset><legend>Artículos incluidos</legend><label className="selector-search"><Search size={15} /><input type="search" value={articleSearch} onChange={(event) => setArticleSearch(event.target.value)} placeholder="Buscar por código, nombre o categoría" /></label><div className="form-check-list">{articles.filter((article) => `${article.code} ${article.name} ${article.category}`.toLocaleLowerCase('es').includes(articleSearch.toLocaleLowerCase('es'))).map((article) => <label key={article.id}><input type="checkbox" checked={editing.articleIds.includes(article.id)} onChange={() => setEditing({ ...editing, articleIds: editing.articleIds.includes(article.id) ? editing.articleIds.filter((id) => id !== article.id) : [...editing.articleIds, article.id] })} /><span>{article.code} · {article.name} · {article.category}</span></label>)}</div></fieldset>
              <button className="button" type="submit"><Save size={17} /> Guardar lote</button>
            </form>
          </aside>
        </>
      )}
    </div>
  )
}
