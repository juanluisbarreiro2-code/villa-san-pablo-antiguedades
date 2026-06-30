import { useEffect } from 'react'
import { ArrowLeft, MessageCircle, ShoppingCart } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { articles, saleLots } from '../data/mockData'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export default function Producto() {
  const { id } = useParams()
  const product = articles.find((article) => article.id === id)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [id])

  if (!product) return <Navigate to="/catalogo" replace />

  const lot = saleLots.find((item) => item.articleIds.includes(product.id))
  const lotArticles = lot ? articles.filter((item) => lot.articleIds.includes(item.id)) : []
  const lotValue = lotArticles.reduce((total, item) => total + item.estimatedValue, 0)
  const price = lot && lotValue ? lot.publishedPrice * (product.estimatedValue / lotValue) : product.estimatedValue
  const saleMode = lot?.mode === 'subasta' ? 'Subasta' : 'Venta directa'
  const status = product.status === 'en_subasta' ? 'En subasta' : product.status === 'reservado' ? 'Reservado' : 'Disponible'
  const subject = encodeURIComponent(product.name)

  return (
    <article className="product-page">
      <Link className="product-page__back" to="/catalogo" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })}><ArrowLeft size={17} /> Volver al catálogo</Link>
      <div className="product-page__layout">
        <div className="product-page__image"><img src={product.imageUrl} alt={product.name} /><span>VSP · Pieza seleccionada</span></div>
        <div className="product-page__content">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-page__description">{product.description}</p>
          <strong className="product-page__price">{money.format(price)}</strong>
          <div className="product-page__facts">
            <span><small>Modalidad de venta</small><strong>{saleMode}</strong></span>
            <span><small>Estado</small><strong>{status}</strong></span>
          </div>
          <div className="product-public-actions">
            <a className="button" href={`mailto:ventas@villasanpablo.com?subject=Comprar%20${subject}`}><ShoppingCart size={17} /> Comprar</a>
            <a className="button button--outline" href={`mailto:ventas@villasanpablo.com?subject=Consulta%20${subject}`}><MessageCircle size={17} /> Consultar</a>
          </div>
        </div>
      </div>
    </article>
  )
}
