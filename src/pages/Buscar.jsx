import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import RecipeCard from '../components/RecipeCard'
import { supabase } from '../lib/supabase'

export default function Buscar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [resultados, setResultados] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!q.trim()) return
    setLoading(true)
    async function buscar() {
      const { data: publicas } = await supabase.from('recetas_publicas').select('*').or(`nombre.ilike.%${q}%,origen.ilike.%${q}%`)
      const { data: propias } = await supabase.from('recetas_usuario').select('*').or(`nombre.ilike.%${q}%,origen.ilike.%${q}%`)
      setResultados([
        ...(publicas || []).map(r => ({ ...r, _tipo: r.tipo })),
        ...(propias || []).map(r => ({ ...r, _tipo: 'propia' })),
      ])
      setLoading(false)
    }
    buscar()
  }, [q])

  return (
    <>
      <Header />
      <div className="list-wrap">
        <div className="breadcrumb">
          <span className="bc-link" onClick={() => navigate('/home')}>Inicio</span>
          <span>›</span><span>Búsqueda</span>
        </div>
        <div className="list-header">
          <h2>Resultados: "{q}"</h2>
          <p>{loading ? 'Buscando...' : `${resultados.length} receta${resultados.length !== 1 ? 's' : ''} encontrada${resultados.length !== 1 ? 's' : ''}`}</p>
        </div>
        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : resultados.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <p>No hay recetas que coincidan con "<strong>{q}</strong>".</p>
          </div>
        ) : (
          <div className="cards-grid">
            {resultados.map(r => <RecipeCard key={r.id} recipe={r} tipo={r._tipo} />)}
          </div>
        )}
      </div>
    </>
  )
}