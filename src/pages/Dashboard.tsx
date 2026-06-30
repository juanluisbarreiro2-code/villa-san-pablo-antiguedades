import { useState } from 'react'
import {
  Boxes,
  CalendarClock,
  CircleDollarSign,
  Gem,
  Gavel,
  PackageSearch,
  PiggyBank,
  TrendingUp,
  Truck,
  WalletCards,
} from 'lucide-react'
import MetricCard from '../components/dashboard/MetricCard'
import {
  acquisitions,
  articleFulfillments,
  articles,
  auctions,
  getRecoveryByAcquisition,
  saleLots,
  sales,
} from '../data/mockData'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const shortDate = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  timeZone: 'UTC',
})

const auctionDate = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const months = [
  { key: '2026-01', label: 'Ene' },
  { key: '2026-02', label: 'Feb' },
  { key: '2026-03', label: 'Mar' },
  { key: '2026-04', label: 'Abr' },
  { key: '2026-05', label: 'May' },
  { key: '2026-06', label: 'Jun' },
]

type ChartDatum = { label: string; value: number }

function LineChart({ data, tone }: { data: ChartDatum[]; tone: 'wine' | 'green' }) {
  const max = Math.max(...data.map((item) => item.value), 1)
  const points = data.map((item, index) => {
    const x = data.length === 1 ? 50 : 7 + (index / (data.length - 1)) * 86
    const y = 82 - (item.value / max) * 66
    return { ...item, x, y }
  })
  const color = tone === 'green' ? '#668064' : '#6b1d2b'
  const fill = tone === 'green' ? '#66806418' : '#6b1d2b16'
  const line = points.map((point) => `${point.x},${point.y}`).join(' ')
  const area = `7,82 ${line} 93,82`

  return (
    <div className="executive-line-chart">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Evolución mensual">
        {[16, 38, 60, 82].map((y) => <line key={y} x1="7" x2="93" y1={y} y2={y} className="chart-grid-line" />)}
        <polygon points={area} fill={fill} />
        <polyline points={line} fill="none" stroke={color} strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
        {points.map((point) => <circle key={point.label} cx={point.x} cy={point.y} r="1.5" fill="#fff" stroke={color} strokeWidth=".8" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="chart-labels">
        {points.map((point) => <span key={point.label}><small>{point.label}</small><strong>{money.format(point.value)}</strong></span>)}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [dateFrom, setDateFrom] = useState('2026-01-01')
  const [dateTo, setDateTo] = useState('2026-06-30')
  const inRange = (value: string) => (!dateFrom || value >= dateFrom) && (!dateTo || value.slice(0, 10) <= dateTo)
  const filteredAcquisitions = acquisitions.filter((item) => inRange(item.acquisitionDate))
  const filteredSales = sales.filter((item) => inRange(item.saleDate))
  const invested = filteredAcquisitions.reduce((total, item) => total + item.totalCost, 0)
  const recovered = filteredSales.reduce((total, item) => total + item.amount, 0)
  const roi = invested ? ((recovered - invested) / invested) * 100 : 0
  const receivable = filteredSales.reduce((total, item) => total + (item.paymentStatus === 'pendiente' ? item.amount : item.paymentStatus === 'parcial' ? item.amount * .5 : 0), 0)
  const pendingDeliveries = articleFulfillments.filter((item) => item.deliveryStatus !== 'entregado').length
  const inventoryArticles = articles.filter((article) => article.status !== 'vendido')
  const inventoryValue = inventoryArticles.reduce((total, article) => total + article.estimatedValue, 0)
  const estimatedProfit = recovered + inventoryValue - invested

  const investmentsByMonth = months.map(({ key, label }) => ({
    label,
    value: filteredAcquisitions.filter((item) => item.acquisitionDate.startsWith(key)).reduce((total, item) => total + item.totalCost, 0),
  }))
  const recoveriesByMonth = months.map(({ key, label }) => ({
    label,
    value: filteredSales.filter((item) => item.saleDate.startsWith(key)).reduce((total, item) => total + item.amount, 0),
  }))

  const inventoryByCategory = Array.from(new Set(inventoryArticles.map((article) => article.category)))
    .map((category) => ({
      category,
      value: inventoryArticles.filter((article) => article.category === category).reduce((total, article) => total + article.estimatedValue, 0),
    }))
    .sort((a, b) => b.value - a.value)

  const palette = ['#5b1723', '#b9975b', '#6f8970', '#8a657d', '#88745d', '#b06d58']
  let currentPercentage = 0
  const donutStops = inventoryByCategory.map((item, index) => {
    const start = currentPercentage
    currentPercentage += inventoryValue ? (item.value / inventoryValue) * 100 : 0
    return `${palette[index % palette.length]} ${start}% ${currentPercentage}%`
  }).join(', ')

  const recentActivity = [...sales]
    .sort((a, b) => b.saleDate.localeCompare(a.saleDate))
    .slice(0, 5)
    .map((sale) => ({
      sale,
      articleNames: articles.filter((article) => sale.articleIds.includes(article.id)).map((article) => article.name),
    }))

  const upcomingAuctions = auctions
    .filter((auction) => auction.status === 'programada' || auction.status === 'en_curso')
    .sort((a, b) => a.date.localeCompare(b.date))

  const topAcquisitions = getRecoveryByAcquisition().sort((a, b) => b.roi - a.roi).slice(0, 3)

  return (
    <div className="dashboard executive-dashboard">
      <header className="dashboard-hero">
        <div>
          <p className="eyebrow">Resumen ejecutivo · Junio 2026</p>
          <h1>Villa San Pablo <em>Antigüedades</em></h1>
          <p className="dashboard-hero__claim">Una mirada integral sobre inversión, inventario y rentabilidad.</p>
        </div>
        <div className="dashboard-hero__principle">
          <span>Resultado estimado</span>
          <strong>{money.format(estimatedProfit)}<br /><small>Capital recuperado + inventario − inversión</small></strong>
        </div>
      </header>

      <div className="date-filter-bar">
        <strong>Período analizado</strong>
        <label>Desde<input type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} /></label>
        <label>Hasta<input type="date" value={dateTo} onChange={(event) => setDateTo(event.target.value)} /></label>
      </div>

      <section className="metrics-grid executive-metrics">
        <MetricCard icon={PiggyBank} label="Inversión total" value={money.format(invested)} detail={`${filteredAcquisitions.length} adquisiciones`} />
        <MetricCard icon={CircleDollarSign} label="Capital recuperado" value={money.format(recovered)} detail={`${Math.round((recovered / invested) * 100)}% de la inversión`} tone="green" />
        <MetricCard icon={Gem} label="Valor de inventario" value={money.format(inventoryValue)} detail={`${inventoryArticles.length} piezas activas`} tone="gold" />
        <MetricCard icon={TrendingUp} label="Ganancia estimada" value={money.format(estimatedProfit)} detail="Resultado potencial consolidado" tone="green" />
        <MetricCard icon={TrendingUp} label="ROI" value={`${roi >= 0 ? '+' : ''}${roi.toFixed(1).replace('.', ',')}%`} detail="Rendimiento realizado" tone="gold" />
        <MetricCard icon={PackageSearch} label="Artículos" value={String(articles.length)} detail={`${articles.filter((item) => item.status === 'vendido').length} vendidos`} />
        <MetricCard icon={Boxes} label="Lotes" value={String(saleLots.length)} detail={`${saleLots.filter((item) => item.status === 'vendido').length} vendidos`} tone="green" />
        <MetricCard icon={Gavel} label="Subastas" value={String(auctions.length)} detail={`${upcomingAuctions.length} activas o próximas`} tone="gold" />
        <MetricCard icon={WalletCards} label="Ventas por cobrar" value={money.format(receivable)} detail="Pendientes y saldos estimados" />
        <MetricCard icon={Truck} label="Vendidos pendientes de entrega" value={String(pendingDeliveries)} detail="Pendientes o coordinados" tone="gold" />
      </section>

      <section className="executive-charts">
        <article className="dashboard-section executive-chart-card">
          <div className="section-heading"><div><p className="eyebrow">Flujo de capital</p><h2>Inversiones por mes</h2></div><span className="chart-total">{money.format(invested)}</span></div>
          <LineChart data={investmentsByMonth} tone="wine" />
        </article>
        <article className="dashboard-section executive-chart-card">
          <div className="section-heading"><div><p className="eyebrow">Rendimiento</p><h2>Recuperaciones por mes</h2></div><span className="chart-total chart-total--green">{money.format(recovered)}</span></div>
          <LineChart data={recoveriesByMonth} tone="green" />
        </article>
        <article className="dashboard-section inventory-chart-card">
          <div className="section-heading"><div><p className="eyebrow">Inventario activo</p><h2>Distribución por categoría</h2></div></div>
          <div className="inventory-chart">
            <div className="inventory-donut" style={{ background: `conic-gradient(${donutStops})` }}><span><strong>{inventoryArticles.length}</strong><small>piezas</small></span></div>
            <div className="inventory-legend">
              {inventoryByCategory.map((item, index) => (
                <div key={item.category}><i style={{ background: palette[index % palette.length] }} /><span>{item.category}</span><strong>{money.format(item.value)}</strong></div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="executive-panels">
        <article className="dashboard-section activity-panel">
          <div className="section-heading"><div><p className="eyebrow">Últimos movimientos</p><h2>Actividad reciente</h2></div></div>
          <div className="activity-list">
            {recentActivity.map(({ sale, articleNames }) => (
              <div key={sale.id}>
                <span className="activity-icon"><CircleDollarSign size={17} /></span>
                <div><strong>Venta cobrada a {sale.buyerName}</strong><p>{articleNames.join(' · ')}</p></div>
                <span className="activity-amount"><strong>{money.format(sale.amount)}</strong><small>{shortDate.format(new Date(sale.saleDate))}</small></span>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-section next-auctions-panel">
          <div className="section-heading"><div><p className="eyebrow">Agenda comercial</p><h2>Próximas subastas</h2></div><CalendarClock size={20} /></div>
          <div className="next-auctions-list">
            {upcomingAuctions.map((auction) => {
              const lots = saleLots.filter((lot) => auction.saleLotIds.includes(lot.id))
              return (
                <div key={auction.id}>
                  <span className="auction-date"><strong>{auctionDate.format(new Date(auction.date)).split(',')[0]}</strong><small>{auctionDate.format(new Date(auction.date)).split(',')[1]}</small></span>
                  <div><strong>{auction.title}</strong><p>{lots.length} {lots.length === 1 ? 'lote' : 'lotes'} · {auction.registeredBidders} postores registrados</p></div>
                  <span className={`article-status article-status--${auction.status === 'en_curso' ? 'active' : 'scheduled'}`}>{auction.status === 'en_curso' ? 'En curso' : 'Programada'}</span>
                </div>
              )
            })}
          </div>
        </article>

        <article className="dashboard-section ranking-panel">
          <div className="section-heading"><div><p className="eyebrow">Desempeño destacado</p><h2>Adquisiciones más rentables</h2></div></div>
          <div className="profit-ranking">
            {topAcquisitions.map((item, index) => (
              <div key={item.acquisitionId}>
                <span className={`ranking-number ranking-number--${index + 1}`}>0{index + 1}</span>
                <div><strong>{item.name}</strong><p>{money.format(item.recovered)} recuperados</p></div>
                <span className={item.roi >= 0 ? 'ranking-roi ranking-roi--positive' : 'ranking-roi'}>{item.roi >= 0 ? '+' : ''}{item.roi.toFixed(1).replace('.', ',')}%</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  )
}
