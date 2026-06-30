import { FormEvent, useState } from 'react'
import { AlertCircle, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { isAuthenticated, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')

  if (isAuthenticated) return <Navigate to="/admin/dashboard" replace />

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim() || !password) {
      setError('Completá el correo electrónico y la contraseña para continuar.')
      return
    }

    if (!login(email, password)) {
      setError('Los datos ingresados no son correctos. Revisalos e intentá nuevamente.')
      return
    }

    setError('')
    navigate('/admin/dashboard', { replace: true })
  }

  return (
    <section className="login-page">
      <div className="login-intro">
        <span className="login-intro__seal">VSP</span>
        <p className="eyebrow">Sistema de gestión comercial</p>
        <h1>El valor de cada pieza,<br /><em>bajo control.</em></h1>
        <p>Administrá adquisiciones, inventario y resultados desde un único espacio.</p>
        <blockquote>“No administramos artículos.<br />Administramos inversiones.”</blockquote>
      </div>

      <div className="login-card">
        <div className="login-card__heading">
          <span><LockKeyhole size={20} /></span>
          <div><p className="eyebrow">Acceso interno</p><h2>Bienvenido</h2></div>
        </div>
        <p className="login-card__description">Ingresá tus credenciales para acceder al panel de administración.</p>

        <form onSubmit={handleSubmit} noValidate autoComplete="off">
          <label className="login-field">
            <span>Correo electrónico</span>
            <div className={error ? 'login-input login-input--error' : 'login-input'}>
              <Mail size={17} />
              <input
                type="email"
                value={email}
                onChange={(event) => { setEmail(event.target.value); setError('') }}
                placeholder="nombre@villasanpablo.com"
                autoComplete="off"
                required
              />
            </div>
          </label>

          <label className="login-field">
            <span>Contraseña</span>
            <div className={error ? 'login-input login-input--error' : 'login-input'}>
              <LockKeyhole size={17} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => { setPassword(event.target.value); setError('') }}
                placeholder="Ingresá tu contraseña"
                autoComplete="new-password"
                required
              />
              <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </label>

          <div className="login-options">
            <label><input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} /><span>Recordarme durante esta sesión</span></label>
            <button type="button" disabled title="Disponible en una futura versión">¿Olvidaste tu contraseña?</button>
          </div>

          {error && <div className="login-error" role="alert"><AlertCircle size={18} /><span><strong>No pudimos iniciar sesión</strong>{error}</span></div>}

          <button className="button login-submit" type="submit">Ingresar <ArrowRight size={17} /></button>
        </form>
        <p className="login-card__help">Acceso reservado al equipo de Villa San Pablo Antigüedades.</p>
      </div>
    </section>
  )
}
