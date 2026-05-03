import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { supabase } from '../lib/supabase'

export default function Home() {
  const navigate = useNavigate()
  const [misRecetas, setMisRecetas] = useState(0)
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    supabase.from('recetas_usuario').select('id').then(({ data }) => setMisRecetas(data?.length || 0))
  }, [])

  function buscar() {
    const q = busqueda.trim()
    if (q) navigate(`/buscar?q=${encodeURIComponent(q)}`)
  }

  return (
    <>
      <Header />
      <div className="home-hero">
        <h2>Cocina con tradición</h2>
        <p>Explora los sabores auténticos de la gastronomía mexicana</p>
        <div className="search-bar">
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)} onKeyDown={e => e.key === 'Enter' && buscar()} placeholder="Buscar recetas, platillos, bebidas..." />
          <button onClick={buscar}>🔍</button>
        </div>
        <div className="stats-bar">
          <div className="stat"><div className="stat-num">6</div><div className="stat-label">Platillos</div></div>
          <div className="stat"><div className="stat-num">6</div><div className="stat-label">Bebidas</div></div>
          <div className="stat"><div className="stat-num">{misRecetas}</div><div className="stat-label">Mis recetas</div></div>
        </div>
      </div>
      <div className="section-wrap">
        <div className="big-cards">
          <button className="big-card comida" onClick={() => navigate('/comida')}>
            <span className="bc-icon">🍽️</span><h3>Comida</h3><p>Platillos tradicionales de la República Mexicana</p>
          </button>
          <button className="big-card bebidas" onClick={() => navigate('/bebidas')}>
            <span className="bc-icon">🥤</span><h3>Bebidas</h3><p>Aguas frescas y bebidas típicas mexicanas</p>
          </button>
          <button className="big-card recetario" onClick={() => navigate('/recetario')}>
            <span className="bc-icon">📒</span><h3>Mi Recetario</h3><p>Crea y guarda tus recetas personales en la nube</p>
          </button>
        </div>
      </div>
    </>
  )
}