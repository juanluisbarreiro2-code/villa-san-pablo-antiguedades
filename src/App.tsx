import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './layouts/AdminLayout'
import PublicLayout from './layouts/PublicLayout'
import Articulos from './pages/Articulos'
import Catalogo from './pages/Catalogo'
import Adquisiciones from './pages/Adquisiciones'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import Lotes from './pages/Lotes'
import Producto from './pages/Producto'
import Subastas from './pages/Subastas'
import { ProtectedRoute } from './auth/AuthContext'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Catalogo />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/producto/:id" element={<Producto />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="adquisiciones" element={<Adquisiciones />} />
        <Route path="compras" element={<Navigate to="/admin/adquisiciones" replace />} />
        <Route path="articulos" element={<Articulos />} />
        <Route path="lotes" element={<Lotes />} />
        <Route path="subastas" element={<Subastas />} />
        <Route path="catalogo" element={<Catalogo />} />
      </Route>

    </Routes>
  )
}
