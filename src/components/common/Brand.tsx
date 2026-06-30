import { Link } from 'react-router-dom'

type BrandProps = {
  compact?: boolean
  light?: boolean
}

export default function Brand({ compact = false, light = false }: BrandProps) {
  return (
    <Link to="/admin" className={`brand ${light ? 'brand--light' : ''}`}>
      <span className="brand__seal">VSP</span>
      {!compact && (
        <span>
          <strong>Villa San Pablo</strong>
          <small>Antigüedades</small>
        </span>
      )}
    </Link>
  )
}
