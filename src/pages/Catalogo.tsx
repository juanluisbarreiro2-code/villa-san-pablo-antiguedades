import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Search, SlidersHorizontal } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import { articles, saleLots, type Article, type ArticleStatus } from '../data/mockData'

const money = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const publicStatuses: ArticleStatus[] = ['disponible', 'publicado', 'en_subasta', 'reservado']

const statusLabels: Partial<Record<ArticleStatus, string>> = {
  disponible: 'Disponible',
  publicado: 'Disponible',
  en_subasta: 'En subasta',
  reservado: 'Reservado',
}

function getProductPrice(article: Article) {
  const lot = saleLots.find((item) => item.articleIds.includes(article.id))
  if (!lot) return article.estimatedValue
  const lotArticles = articles.filter((item) => lot.articleIds.includes(item.id))
  const totalValue = lotArticles.reduce((total, item) => total + item.estimatedValue, 0)
  return totalValue ? lot.publishedPrice * (article.estimatedValue / totalValue) : article.estimatedValue
}

export default function Catalogo() {
  const isAdmin = useLocation().pathname.startsWith('/admin')
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todas')
  const [priceRange, setPriceRange] = useState('todos')
  const [availability, setAvailability] = useState('todos')

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  const products = useMemo(() => articles
    .filter((article) => publicStatuses.includes(article.status))
    .map((article) => ({ article, price: getProductPrice(article) })), [])

  const categories = useMemo(() => ['Todas', ...Array.from(new Set(products.map(({ article }) => article.category))).sort()], [products])

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('es')
    return products.filter(({ article, price }) => {
      const matchesName = !normalizedQuery || article.name.toLocaleLowerCase('es').includes(normalizedQuery)
      const matchesCategory = category === 'Todas' || article.category === category
      const matchesPrice = priceRange === 'todos'
        || (priceRange === 'hasta-3000' && price < 3000)
        || (priceRange === '3000-7000' && price >= 3000 && price <= 7000)
        || (priceRange === 'mas-7000' && price > 7000)
      const matchesAvailability = availability === 'todos'
        || (availability === 'disponible' && ['disponible', 'publicado'].includes(article.status))
        || article.status === availability
      return matchesName && matchesCategory && matchesPrice && matchesAvailability
    })
  }, [availability, category, priceRange, products, query])

  if (isAdmin) {
    return (
      <div className="dashboard">
        <PageHeader title="Catálogo" description="Selección de piezas visibles en el sitio público." action={<button className="button" onClick={() => navigate('/admin/articulos')}>Gestionar catálogo</button>} />
        <section className="dashboard-section">
          <div className="section-heading"><div><p className="eyebrow">Vista publicada</p><h2>Piezas del catálogo</h2></div><span className="section-heading__meta">{products.length} piezas visibles</span></div>
          <div className="product-grid admin-product-grid">{products.map(({ article, price }) => <Link className="product-card" to={`/producto/${article.id}`} key={article.id}><div className="product-card__image"><img src={article.imageUrl} alt={article.name} /><span className={`product-badge product-badge--${article.status}`}>{statusLabels[article.status]}</span></div><div className="product-card__body"><span>{article.category}</span><h3>{article.name}</h3><strong>{money.format(price)}</strong></div></Link>)}</div>
        </section>
      </div>
    )
  }

  return (
    <div className="public-catalog">
      <section className="catalog-landing">
        <div className="catalog-landing__content">
          <p className="eyebrow">Colección · Buenos Aires</p>
          <h1>Objetos con historia,<br /><em>nuevos destinos.</em></h1>
          <p>Una selección cuidada de mobiliario, arte y piezas únicas que atraviesan generaciones.</p>
          <label className="catalog-search">
            <Search size={20} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="¿Qué pieza estás buscando?" aria-label="Buscar productos por nombre" />
            <span>Buscar</span>
          </label>
          <div className="catalog-categories" aria-label="Filtrar por categoría">
            {categories.map((item) => (
              <button key={item} className={category === item ? 'catalog-category catalog-category--active' : 'catalog-category'} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        </div>
        <div className="catalog-landing__image" aria-hidden="true">
          <img src={products[0]?.article.imageUrl} alt="" />
          <span>Curaduría<br />Villa San Pablo</span>
        </div>
      </section>

      <section className="catalog-collection">
        <header className="catalog-collection__header">
          <div><p className="eyebrow">Catálogo seleccionado</p><h2>Piezas disponibles</h2><p>{filteredProducts.length} piezas encontradas</p></div>
          <div className="catalog-filters">
            <SlidersHorizontal size={18} />
            <label><span>Precio</span><select value={priceRange} onChange={(event) => setPriceRange(event.target.value)}><option value="todos">Todos los precios</option><option value="hasta-3000">Hasta USD 3.000</option><option value="3000-7000">USD 3.000–7.000</option><option value="mas-7000">Más de USD 7.000</option></select></label>
            <label><span>Disponibilidad</span><select value={availability} onChange={(event) => setAvailability(event.target.value)}><option value="todos">Todas</option><option value="disponible">Disponible</option><option value="en_subasta">En subasta</option><option value="reservado">Reservado</option></select></label>
          </div>
        </header>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map(({ article, price }) => (
              <Link className="product-card" to={`/producto/${article.id}`} key={article.id}>
                <div className="product-card__image">
                  <img src={article.imageUrl} alt={article.name} />
                  <span className={`product-badge product-badge--${article.status}`}>{statusLabels[article.status]}</span>
                  <span className="product-card__action"><ArrowRight size={18} /></span>
                </div>
                <div className="product-card__body">
                  <span>{article.category}</span>
                  <h3>{article.name}</h3>
                  <strong>{money.format(price)}</strong>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="catalog-empty"><Search size={28} /><h3>No encontramos piezas</h3><p>Probá cambiando la búsqueda o los filtros seleccionados.</p><button onClick={() => { setQuery(''); setCategory('Todas'); setPriceRange('todos'); setAvailability('todos') }}>Limpiar filtros</button></div>
        )}
      </section>
    </div>
  )
}
