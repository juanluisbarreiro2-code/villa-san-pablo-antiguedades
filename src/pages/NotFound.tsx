import { ArrowRight, Home, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="not-found-card">
        <div className="not-found-brand" aria-label="Villa San Pablo Antigüedades">
          <span className="brand__seal">VSP</span>
          <span><strong>Villa San Pablo</strong><small>Antigüedades</small></span>
        </div>
        <span className="not-found-code">404</span>
        <p className="eyebrow">No pudimos encontrar este destino</p>
        <h1>Página no encontrada</h1>
        <p>La página que buscás no existe o fue movida.</p>
        <div className="not-found-actions">
          <Link to="/" className="button"><Home size={17} /> Ir al Inicio</Link>
          <Link to="/catalogo" className="button button--outline"><Search size={17} /> Ver Catálogo</Link>
          <Link to="/login" className="not-found-login">Acceso interno <ArrowRight size={15} /></Link>
        </div>
      </div>
    </section>
  )
}
