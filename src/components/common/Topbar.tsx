import { Menu } from 'lucide-react'

type TopbarProps = { onMenuOpen: () => void }

export default function Topbar({ onMenuOpen }: TopbarProps) {
  return (
    <header className="topbar">
      <button className="topbar__menu" onClick={onMenuOpen} aria-label="Abrir menú"><Menu /></button>
      <div className="topbar__account">
        <span className="avatar">AD</span>
        <span><strong>Administrador</strong><small>Gestión interna</small></span>
      </div>
    </header>
  )
}
