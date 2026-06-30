import { Boxes, Gavel, LayoutDashboard, LogOut, PackageSearch, ShoppingBag, Store, X } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import Brand from './Brand'
import { useAuth } from '../../auth/AuthContext'

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/adquisiciones', label: 'Adquisiciones', icon: ShoppingBag },
  { to: '/admin/articulos', label: 'Artículos', icon: PackageSearch },
  { to: '/admin/lotes', label: 'Lotes', icon: Boxes },
  { to: '/admin/subastas', label: 'Subastas', icon: Gavel },
  { to: '/admin/catalogo', label: 'Catálogo', icon: Store },
]

type SidebarProps = { open: boolean; onClose: () => void }

export default function Sidebar({ open, onClose }: SidebarProps) {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const handleLogout = () => {
    logout()
    onClose()
    navigate('/login', { replace: true })
  }
  return (
    <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
      <div className="sidebar__brand">
        <Brand light />
        <button onClick={onClose} aria-label="Cerrar menú"><X size={20} /></button>
      </div>
      <p className="sidebar__label">Administración</p>
      <nav>
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) => isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'}
          >
            <Icon size={19} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__footer">
        <div className="sidebar__profile">
          <span>VSP</span>
          <p>Gestión comercial<br /><small>Versión inicial</small></p>
        </div>
        <button type="button" className="sidebar__logout" onClick={handleLogout}><LogOut size={17} /><span>Cerrar sesión</span></button>
      </div>
    </aside>
  )
}
