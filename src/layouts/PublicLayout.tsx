import { Outlet } from 'react-router-dom'
import PublicHeader from '../components/common/PublicHeader'

export default function PublicLayout() {
  return (
    <div className="public-shell">
      <PublicHeader />
      <main><Outlet /></main>
      <footer className="public-footer">© 2026 Villa San Pablo Antigüedades</footer>
    </div>
  )
}
