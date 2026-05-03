import { useNavigate, useLocation } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  return (
    <header className="header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="header-logo" onClick={() => navigate('/home')}>🌮 La Carta</div>
        <nav className="header-nav">
          <button className={`nav-btn ${location.pathname === '/comida' ? 'active' : ''}`} onClick={() => navigate('/comida')}>Comida</button>
          <button className={`nav-btn ${location.pathname === '/bebidas' ? 'active' : ''}`} onClick={() => navigate('/bebidas')}>Bebidas</button>
          <button className={`nav-btn ${location.pathname === '/recetario' ? 'active' : ''}`} onClick={() => navigate('/recetario')}>Mi Recetario</button>
        </nav>
      </div>
    </header>
  )
}