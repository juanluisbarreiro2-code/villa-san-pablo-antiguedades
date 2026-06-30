import { Link, NavLink } from 'react-router-dom'

export default function PublicHeader() {
  return (
    <header className="public-header">
      <Link to="/" className="brand" aria-label="Villa San Pablo Antigüedades — Inicio">
        <span className="brand__seal">VSP</span>
        <span>
          <strong>Villa San Pablo</strong>
          <small>Antigüedades</small>
        </span>
      </Link>
      <nav>
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/catalogo">Catálogo</NavLink>
        <Link to="/login" className="button button--outline">Acceso interno</Link>
      </nav>
    </header>
  )
}
