import { createContext, type ReactNode, useContext, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

const mockUser = {
  email: 'admin@villasanpablo.com',
  password: '123456',
}

type AuthContextValue = {
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = (email: string, password: string) => {
    const isValid = email.trim().toLocaleLowerCase('es') === mockUser.email && password === mockUser.password
    setIsAuthenticated(isValid)
    return isValid
  }

  const logout = () => setIsAuthenticated(false)

  return <AuthContext.Provider value={{ isAuthenticated, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe utilizarse dentro de AuthProvider')
  return context
}

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  return isAuthenticated
    ? children
    : <Navigate to="/login" replace state={{ from: location.pathname }} />
}
