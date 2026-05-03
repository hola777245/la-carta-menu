import { useNavigate } from 'react-router-dom'

export default function Welcome() {
  const navigate = useNavigate()
  return (
    <div className="welcome">
      <div className="welcome-deco">
        <div className="deco deco1"></div>
        <div className="deco deco2"></div>
        <div className="deco deco3"></div>
      </div>
      <div className="welcome-content">
        <div className="welcome-badge">🇲🇽 Gastronomía Mexicana</div>
        <span className="welcome-icon">🌮</span>
        <h1 className="welcome-title">La Carta</h1>
        <p className="welcome-sub">Descubre los sabores auténticos de México. Explora platillos, bebidas tradicionales y comparte tus propias recetas.</p>
        <button className="welcome-btn" onClick={() => navigate('/home')}>¡Explorar recetas! →</button>
        <div className="welcome-feats">
          <div className="w-feat"><span>🍽️</span> Comida mexicana</div>
          <div className="w-feat"><span>🥤</span> Bebidas típicas</div>
          <div className="w-feat"><span>📒</span> Tu recetario</div>
          <div className="w-feat"><span>☁️</span> Guardado en Supabase</div>
        </div>
      </div>
    </div>
  )
}