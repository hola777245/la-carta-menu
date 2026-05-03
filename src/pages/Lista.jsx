import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import RecipeCard from '../components/RecipeCard'
import { supabase } from '../lib/supabase'

export default function Lista() {
  const navigate = useNavigate()
  const location = useLocation()
  const tipo = location.pathname === '/comida' ? 'comida' : 'bebida'
  const [recetas, setRecetas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    supabase.from('recetas_publicas').select('*').eq('tipo', tipo).then(({ data }) => {
      setRecetas(data || [])
      setLoading(false)
    })
  }, [tipo])

  return (
    <>
      <Header />
      <div className="list-wrap">
        <div className="breadcrumb">
          <span className="bc-link" onClick={() => navigate('/home')}>Inicio</span>
          <span>›</span>
          <span>{tipo === 'comida' ? 'Comida' : 'Bebidas'}</span>
        </div>
        <div className="list-header">
          <h2>{tipo === 'comida' ? 'Comida Mexicana' : 'Bebidas Mexicanas'}</h2>
          <p>{tipo === 'comida' ? 'Platillos tradicionales de la República' : 'Aguas frescas y bebidas típicas'}</p>
        </div>
        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : (
          <div className="cards-grid">
            {recetas.map(r => <RecipeCard key={r.id} recipe={r} tipo={tipo} />)}
          </div>
        )}
      </div>
    </>
  )
}