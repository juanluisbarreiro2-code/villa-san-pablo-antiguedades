import { useEffect, useMemo, useState } from 'react'
import {
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  Eye,
  Gavel,
  Search,
  Plus,
  Pencil,
  Settings,
  Save,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import MetricCard from '../components/dashboard/MetricCard'
import PageHeader from '../components/common/PageHeader'
import {
  articles,
  auctions,
  saleLots,
  type Auction,
  type AuctionStatus,
} from '../data/mockData'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const date = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

const statusLabels: Record<AuctionStatus, string> = {
  programada: 'Programada',
  en_curso: 'En curso',
  finalizada: 'Finalizada',
  cancelada: 'Cancelada',
}

const statusTones: Record<AuctionStatus, string> = {
  programada: 'scheduled',
  en_curso: 'active',
  finalizada: 'finished',
  cancelada: 'cancelled',
}

function getRecommendation(auction: Auction) {
  if (auction.status === 'en_curso') return 'Monitorear las ofertas en tiempo real y reforzar la comunicación de los lotes con mayor interés.'
  if (auction.status === 'programada') return 'Impulsar la difusión previa y confirmar la participación de los postores registrados antes de la apertura.'
  if (auction.status === 'finalizada') return 'Revisar resultados, documentar adjudicaciones y analizar el rendimiento frente a la estimación.'
  return 'Registrar el motivo de cancelación y evaluar una nueva fecha para los lotes involucrados.'
}

export default function Subastas() {
  const [auctionsData, setAuctionsData] = useState<Auction[]>(auctions)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'todos' | AuctionStatus>('todos')
  const [selected, setSelected] = useState<Auction | null>(null)
  const [editing, setEditing] = useState<Auction | null>(null)
  const [editorMode, setEditorMode] = useState<'create' | 'edit' | 'admin'>('edit')
  const [lotSearch, setLotSearch] = useState('')

  const rows = useMemo(() => auctionsData.map((auction) => {
    const includedLots = saleLots.filter((lot) => auction.saleLotIds.includes(lot.id))
    const includedArticleIds = new Set(includedLots.flatMap((lot) => lot.articleIds))
    return {
      auction,
      includedLots,
      articleCount: articles.filter((article) => includedArticleIds.has(article.id)).length,
      estimatedRevenue: includedLots.reduce((total, lot) => total + lot.publishedPrice, 0),
    }
  }), [auctionsData])

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('es')
    return rows.filter(({ auction }) => {
      const matchesQuery = !normalizedQuery || auction.title.toLocaleLowerCase('es').includes(normalizedQuery)
      return matchesQuery && (status === 'todos' || auction.status === status)
    })
  }, [query, rows, status])

  const selectedRow = rows.find(({ auction }) => auction.id === selected?.id)
  const upcomingCount = auctionsData.filter((auction) => auction.status === 'programada').length
  const activeCount = auctionsData.filter((auction) => auction.status === 'en_curso').length
  const finishedCount = auctionsData.filter((auction) => auction.status === 'finalizada').length
  const estimatedSales = rows.reduce((total, row) => total + row.estimatedRevenue, 0)

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [selected])

  const openEditor = (auction: Auction, mode: 'edit' | 'admin') => { setLotSearch(''); setEditing(auction); setEditorMode(mode) }
  const openCreate = () => {
    setLotSearch('')
    setEditing({ id: `auc-local-${Date.now()}`, code: `SUB-2026-${String(auctionsData.length + 1).padStart(3, '0')}`, title: '', date: '2026-07-01T18:00', closingDate: '2026-07-01T22:00', status: 'programada', saleLotIds: [], bidsCount: 0, registeredBidders: 0, bestBid: 0, auctioneer: 'Equipo VSP' })
    setEditorMode('create')
  }
  const saveAuction = (event: React.FormEvent) => {
    event.preventDefault()
    if (!editing) return
    setAuctionsData((current) => current.some((auction) => auction.id === editing.id) ? current.map((auction) => auction.id === editing.id ? editing : auction) : [...current, editing])
    setSelected((current) => current?.id === editing.id ? editing : current)
    setEditing(null)
  }

  return (
    <div className="dashboard">
      <PageHeader
        eyebrow="Eventos comerciales"
        title="Subastas"
        description="Planificación, seguimiento y análisis de eventos de venta."
        action={<button className="button" onClick={openCreate}><Plus size={17} /> Crear subasta</button>}
      />

      <section className="metrics-grid acquisitions-metrics">
        <MetricCard icon={CalendarClock} label="Próximas subastas" value={String(upcomingCount)} detail="Eventos programados" tone="gold" />
        <MetricCard icon={Gavel} label="Subastas activas" value={String(activeCount)} detail="Eventos recibiendo ofertas" />
        <MetricCard icon={CheckCircle2} label="Subastas finalizadas" value={String(finishedCount)} detail="Eventos cerrados" tone="green" />
        <MetricCard icon={CircleDollarSign} label="Ventas totales estimadas" value={money.format(estimatedSales)} detail="Según precios publicados" tone="gold" />
      </section>

      <section className="dashboard-section acquisitions-section">
        <div className="section-heading articles-heading">
          <div>
            <p className="eyebrow">Agenda de eventos</p>
            <h2>Gestión de subastas</h2>
          </div>
          <span className="section-heading__meta">{filteredRows.length} de {auctionsData.length} subastas</span>
        </div>

        <div className="articles-toolbar">
          <label className="articles-search">
            <Search size={17} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nombre de subasta..."
              aria-label="Buscar por nombre de subasta"
            />
          </label>
          <label className="articles-filter">
            <span>Estado</span>
            <select value={status} onChange={(event) => setStatus(event.target.value as 'todos' | AuctionStatus)} aria-label="Filtrar por estado">
              <option value="todos">Todos los estados</option>
              {Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>

        <div className="acquisitions-table-wrap">
          <table className="acquisitions-table auctions-table">
            <thead>
              <tr>
                <th>Código</th><th>Nombre de la subasta</th><th>Fecha</th><th>Lotes</th>
                <th>Valor estimado</th><th>Ofertas actuales</th><th>Estado</th><th>Martillero</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map(({ auction, includedLots, estimatedRevenue }) => (
                <tr key={auction.id} onClick={() => setSelected(auction)} tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && setSelected(auction)}>
                  <td><span className="acquisition-code">{auction.code}</span></td>
                  <td><strong>{auction.title}</strong></td>
                  <td>{date.format(new Date(auction.date))}</td>
                  <td><span className="lot-article-count"><Gavel size={14} /> {includedLots.length} {includedLots.length === 1 ? 'lote' : 'lotes'}</span></td>
                  <td>{money.format(estimatedRevenue)}</td>
                  <td><span className="auction-bids">{auction.bidsCount}<small>{auction.bestBid > 0 ? `Mejor: ${money.format(auction.bestBid)}` : 'Sin ofertas'}</small></span></td>
                  <td><span className={`article-status article-status--${statusTones[auction.status]}`}>{statusLabels[auction.status]}</span></td>
                  <td>{auction.auctioneer}</td>
                  <td><div className="row-actions"><button className="table-action" onClick={(event) => { event.stopPropagation(); setSelected(auction) }} aria-label={`Ver detalle de ${auction.title}`}><Eye size={17} /></button><button className="table-action" onClick={(event) => { event.stopPropagation(); openEditor(auction, 'edit') }} aria-label={`Editar ${auction.title}`}><Pencil size={16} /></button><button className="table-action" onClick={(event) => { event.stopPropagation(); openEditor(auction, 'admin') }} aria-label={`Administrar ${auction.title}`}><Settings size={16} /></button></div></td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr className="articles-empty-row">
                  <td colSpan={9}><Search size={22} /><strong>No encontramos subastas</strong><span>Probá con otro nombre o estado.</span></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="table-hint">Seleccioná una fila para consultar toda la información del evento.</p>
      </section>

      {selected && selectedRow && (
        <>
          <button className="detail-backdrop" onClick={() => setSelected(null)} aria-label="Cerrar detalle" />
          <aside className="acquisition-detail auction-detail" aria-label={`Detalle de ${selected.title}`} aria-modal="true" role="dialog">
            <header>
              <div><p className="eyebrow">Ficha de subasta</p><h2>{selected.title}</h2><span>{selected.code}</span></div>
              <button onClick={() => setSelected(null)} aria-label="Cerrar panel"><X size={21} /></button>
            </header>
            <div className="detail-status">
              <span className={`article-status article-status--${statusTones[selected.status]}`}>{statusLabels[selected.status]}</span>
              <span>{selected.auctioneer}</span>
            </div>
            <dl className="detail-grid">
              <div><dt>Ingreso estimado</dt><dd>{money.format(selectedRow.estimatedRevenue)}</dd></div>
              <div><dt>Mejor oferta</dt><dd>{selected.bestBid > 0 ? money.format(selected.bestBid) : '—'}</dd></div>
              <div><dt>Postores registrados</dt><dd>{selected.registeredBidders}</dd></div>
              <div><dt>Ofertas recibidas</dt><dd>{selected.bidsCount}</dd></div>
            </dl>
            <dl className="detail-list auction-information">
              <div><dt>Inicio</dt><dd>{date.format(new Date(selected.date))}</dd></div>
              <div><dt>Cierre</dt><dd>{date.format(new Date(selected.closingDate))}</dd></div>
              <div><dt>Martillero</dt><dd>{selected.auctioneer}</dd></div>
              <div><dt>Estado</dt><dd>{statusLabels[selected.status]}</dd></div>
            </dl>

            <section className="lot-contents">
              <div className="lot-contents__heading"><div><p className="eyebrow">Composición</p><h3>Lotes incluidos</h3></div><span>{selectedRow.includedLots.length}</span></div>
              <div className="auction-lot-list">
                {selectedRow.includedLots.map((lot) => (
                  <article key={lot.id}>
                    <span><Gavel size={17} /></span>
                    <div><strong>{lot.title}</strong><small>{lot.code} · {lot.articleIds.length} artículos</small></div>
                    <b>{money.format(lot.publishedPrice)}</b>
                  </article>
                ))}
              </div>
            </section>

            <div className="auction-audience">
              <Users size={20} />
              <div><strong>{selected.registeredBidders} postores registrados</strong><span>Participantes habilitados para ofertar en este evento.</span></div>
            </div>
            <div className="detail-note"><Sparkles size={18} /><p><strong>Recomendación</strong><span>{getRecommendation(selected)}</span></p></div>
            <div className="detail-actions"><button className="button button--outline" onClick={() => openEditor(selected, 'edit')}><Pencil size={16} /> Editar</button><button className="button" onClick={() => openEditor(selected, 'admin')}><Settings size={16} /> Administrar</button></div>
          </aside>
        </>
      )}

      {editing && (
        <>
          <button className="detail-backdrop" onClick={() => setEditing(null)} aria-label="Cerrar formulario" />
          <aside className="acquisition-detail editor-panel" role="dialog" aria-modal="true">
            <header><div><p className="eyebrow">Gestión de subastas</p><h2>{editorMode === 'create' ? 'Crear subasta' : editorMode === 'admin' ? 'Administrar subasta' : 'Editar subasta'}</h2><span>{editing.code}</span></div><button onClick={() => setEditing(null)} aria-label="Cerrar"><X size={21} /></button></header>
            <form className="entity-form" onSubmit={saveAuction}>
              <label>Título<input value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} required /></label>
              <div className="form-grid"><label>Fecha<input type="datetime-local" value={editing.date.slice(0, 16)} onChange={(event) => setEditing({ ...editing, date: event.target.value })} required /></label><label>Fecha de cierre<input type="datetime-local" value={editing.closingDate.slice(0, 16)} onChange={(event) => setEditing({ ...editing, closingDate: event.target.value })} required /></label></div>
              <label>Estado<select value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value as AuctionStatus })}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
              <fieldset><legend>Lotes incluidos</legend><label className="selector-search"><Search size={15} /><input type="search" value={lotSearch} onChange={(event) => setLotSearch(event.target.value)} placeholder="Buscar lote o artículo por palabra clave" /></label><div className="form-check-list">{saleLots.filter((lot) => { const included = articles.filter((article) => lot.articleIds.includes(article.id)); return `${lot.code} ${lot.title} ${included.map((article) => `${article.code} ${article.name} ${article.category}`).join(' ')}`.toLocaleLowerCase('es').includes(lotSearch.toLocaleLowerCase('es')) }).map((lot) => <label key={lot.id}><input type="checkbox" checked={editing.saleLotIds.includes(lot.id)} onChange={() => setEditing({ ...editing, saleLotIds: editing.saleLotIds.includes(lot.id) ? editing.saleLotIds.filter((id) => id !== lot.id) : [...editing.saleLotIds, lot.id] })} /><span>{lot.code} · {lot.title}</span></label>)}</div></fieldset>
              <button className="button" type="submit"><Save size={17} /> Guardar subasta</button>
            </form>
          </aside>
        </>
      )}
    </div>
  )
}
