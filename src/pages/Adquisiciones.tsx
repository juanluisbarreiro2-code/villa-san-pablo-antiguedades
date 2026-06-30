import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  CircleDollarSign,
  Eye,
  PackageCheck,
  PiggyBank,
  TrendingUp,
  Info,
  X,
} from 'lucide-react'
import MetricCard from '../components/dashboard/MetricCard'
import PageHeader from '../components/common/PageHeader'
import {
  acquisitions,
  articles,
  getAcquisitionStatusLabel,
  getRecoveryByAcquisition,
  getTotalInvested,
  getTotalRecovered,
  sales,
  type Acquisition,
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
  timeZone: 'UTC',
})

const statusTone = {
  rentable: 'profitable',
  en_recuperacion: 'recovering',
  inventario_libre: 'free',
  amortizada: 'amortized',
} as const

export default function Adquisiciones() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<Acquisition | null>(null)
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const recovery = getRecoveryByAcquisition()
  const invested = getTotalInvested()
  const recovered = getTotalRecovered()
  const averageRoi = recovery.reduce((total, item) => total + item.roi, 0) / recovery.length

  const rows = useMemo(() => acquisitions.map((acquisition) => {
    const financials = recovery.find((item) => item.acquisitionId === acquisition.id)!
    const acquisitionArticles = articles.filter((article) => article.acquisitionId === acquisition.id)

    return {
      acquisition,
      financials,
      estimatedValue: acquisitionArticles.reduce((total, article) => total + article.estimatedValue, 0),
      articleCount: acquisitionArticles.length,
      activeArticles: acquisitionArticles.filter((article) => article.status !== 'vendido').length,
    }
  }), [recovery])

  const activeCount = rows.filter((row) => row.activeArticles > 0).length
  const selectedRow = rows.find((row) => row.acquisition.id === selected?.id)
  const filteredRows = rows.filter(({ acquisition }) =>
    (!dateFrom || acquisition.acquisitionDate >= dateFrom) &&
    (!dateTo || acquisition.acquisitionDate <= dateTo),
  )

  useEffect(() => {
    if (!selected) return
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setSelected(null)
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [selected])

  return (
    <div className="dashboard">
      <PageHeader
        eyebrow="Gestión patrimonial"
        title="Adquisiciones"
        description="Seguimiento financiero y operativo de cada incorporación patrimonial."
      />

      <section className="metrics-grid acquisitions-metrics">
        <MetricCard icon={PiggyBank} label="Capital invertido" value={money.format(invested)} detail={`${acquisitions.length} adquisiciones registradas`} />
        <MetricCard icon={CircleDollarSign} label="Capital recuperado" value={money.format(recovered)} detail={`${Math.round((recovered / invested) * 100)}% del capital invertido`} tone="green" />
        <MetricCard icon={TrendingUp} label="ROI promedio" value={`${averageRoi >= 0 ? '+' : ''}${averageRoi.toFixed(1).replace('.', ',')}%`} detail="Rendimiento medio por adquisición" tone="gold" />
        <MetricCard icon={PackageCheck} label="Adquisiciones activas" value={String(activeCount)} detail="Con inventario pendiente de venta" />
      </section>

      <section className="dashboard-section acquisitions-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Cartera de inversiones</p>
            <h2>Detalle de adquisiciones</h2>
          </div>
          <span className="section-heading__meta"><CircleDollarSign size={17} /> Valores expresados en USD</span>
        </div>

        <div className="date-filter-bar date-filter-bar--compact">
          <strong>Filtrar por fecha</strong>
          <label>Desde<input type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} /></label>
          <label>Hasta<input type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} /></label>
        </div>

        <div className="financial-criteria">
          <Info size={18} />
          <div><strong>Criterios de estado financiero</strong><p><b>En recuperación:</b> recuperado &lt; 100% · <b>Amortizada:</b> ≥ 100% y &lt; 120% · <b>Rentable:</b> ≥ 120% y &lt; 150% · <b>Inventario libre:</b> ≥ 150%</p><small>Los criterios son parametrizables en futuras versiones.</small></div>
        </div>

        <div className="acquisitions-table-wrap">
          <table className="acquisitions-table">
            <thead>
              <tr>
                <th>Código</th><th>Nombre</th><th>Vendedor</th><th>Fecha</th>
                <th>Inversión</th><th>Valor estimado</th><th>Recuperado</th>
                <th>ROI</th><th>Estado</th><th>Responsable</th><th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map(({ acquisition, financials, estimatedValue }) => (
                <tr key={acquisition.id} onClick={() => setSelected(acquisition)} tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && setSelected(acquisition)}>
                  <td><span className="acquisition-code">{acquisition.code}</span></td>
                  <td><strong>{acquisition.name}</strong></td>
                  <td>{acquisition.supplier}</td>
                  <td>{date.format(new Date(acquisition.acquisitionDate))}</td>
                  <td>{money.format(acquisition.totalCost)}</td>
                  <td>{money.format(estimatedValue)}</td>
                  <td>{money.format(financials.recovered)}</td>
                  <td><span className={financials.roi >= 0 ? 'roi roi--positive' : 'roi roi--negative'}>{financials.roi >= 0 ? '+' : ''}{financials.roi.toFixed(1).replace('.', ',')}%</span></td>
                  <td><span className={`status-pill status-pill--${statusTone[acquisition.financialStatus]}`}>{getAcquisitionStatusLabel(acquisition.financialStatus)}</span></td>
                  <td>{acquisition.responsible}</td>
                  <td><button className="table-action" onClick={(event) => { event.stopPropagation(); setSelected(acquisition) }} aria-label={`Ver detalle de ${acquisition.name}`}><Eye size={17} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="table-hint">Seleccioná una fila para consultar el detalle completo.</p>
      </section>

      {selected && selectedRow && (
        <>
          <button className="detail-backdrop" onClick={() => setSelected(null)} aria-label="Cerrar detalle" />
          <aside className="acquisition-detail" aria-label={`Detalle de ${selected.name}`} aria-modal="true" role="dialog">
            <header>
              <div><p className="eyebrow">Ficha de adquisición</p><h2>{selected.name}</h2><span>{selected.code}</span></div>
              <button onClick={() => setSelected(null)} aria-label="Cerrar panel"><X size={21} /></button>
            </header>
            <div className="detail-status">
              <span className={`status-pill status-pill--${statusTone[selected.financialStatus]}`}>{getAcquisitionStatusLabel(selected.financialStatus)}</span>
              <span>{selected.type === 'compra' ? 'Adquisición directa' : 'Consignación'}</span>
            </div>
            <dl className="detail-grid">
              <div><dt>Inversión</dt><dd>{money.format(selected.totalCost)}</dd></div>
              <div><dt>Recuperado</dt><dd>{money.format(selectedRow.financials.recovered)}</dd></div>
              <div><dt>Valor estimado</dt><dd>{money.format(selectedRow.estimatedValue)}</dd></div>
              <div><dt>ROI actual</dt><dd className={selectedRow.financials.roi >= 0 ? 'positive' : 'negative'}>{selectedRow.financials.roi >= 0 ? '+' : ''}{selectedRow.financials.roi.toFixed(1).replace('.', ',')}%</dd></div>
            </dl>
            <div className="detail-recovery">
              <div><span>Recuperación de capital</span><strong>{Math.round(selectedRow.financials.recoveryPercentage)}%</strong></div>
              <div className="progress-track"><span style={{ width: `${Math.min(selectedRow.financials.recoveryPercentage, 100)}%` }} /></div>
            </div>
            <dl className="detail-list">
              <div><dt>Vendedor</dt><dd>{selected.supplier}</dd></div>
              <div><dt>Fecha de adquisición</dt><dd>{date.format(new Date(selected.acquisitionDate))}</dd></div>
              <div><dt>Responsable</dt><dd>{selected.responsible}</dd></div>
              <div><dt>Artículos asociados</dt><dd>{selectedRow.articleCount}</dd></div>
              <div><dt>Inventario activo</dt><dd>{selectedRow.activeArticles} artículos</dd></div>
              <div><dt>Operaciones cobradas</dt><dd>{sales.filter((sale) => sale.acquisitionId === selected.id).length}</dd></div>
            </dl>
            <div className="detail-note"><ArrowUpRight size={18} /><p><strong>Resultado actual</strong><span>{selectedRow.financials.balance >= 0 ? `Margen recuperado de ${money.format(selectedRow.financials.balance)}.` : `Restan ${money.format(Math.abs(selectedRow.financials.balance))} para amortizar la inversión.`}</span></p></div>
            <button className="button detail-primary-action" onClick={() => navigate(`/admin/articulos?adquisicion=${selected.id}`)}>Ver artículos de esta adquisición <ArrowUpRight size={17} /></button>
          </aside>
        </>
      )}
    </div>
  )
}
