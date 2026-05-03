import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import RecipeCard from '../components/RecipeCard'
import Modal from '../components/Modal'
import { supabase } from '../lib/supabase'

const USER_ID = 'usuario_web_demo'

export default function Recetario() {
  const navigate = useNavigate()
  const [recetas, setRecetas] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editando, setEditando] = useState(null)
  const [toast, setToast] = useState('')

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 2800) }

  async function cargar() {
    const { data } = await supabase.from('recetas_usuario').select('*').eq('user_id', USER_ID).order('created_at', { ascending: false })
    setRecetas(data || [])
    setLoading(false)
  }

  useEffect(() => { cargar() }, [])

  async function guardar(form) {
    if (editando) {
      await supabase.from('recetas_usuario').update({
        nombre: form.nombre, origen: form.origen, emoji: form.emoji,
        descripcion: form.descripcion, porciones: form.porciones,
        ingredientes: form.ingredientes, pasos: form.pasos,
      }).eq('id', editando.id)
      showToast('Receta actualizada ✓')
    } else {
      await supabase.from('recetas_usuario').insert({
        user_id: USER_ID, nombre: form.nombre, origen: form.origen,
        emoji: form.emoji, descripcion: form.descripcion,
        porciones: form.porciones, ingredientes: form.ingredientes,
        pasos: form.pasos, rating: +(Math.random() * 1 + 3.5).toFixed(1),
      })
      showToast('¡Receta guardada! ✓')
    }
    setModalOpen(false)
    setEditando(null)
    cargar()
  }

  async function eliminar(id) {
    await supabase.from('recetas_usuario').delete().eq('id', id)
    showToast('Receta eliminada')
    cargar()
  }

  return (
    <>
      <Header />
      <div className="list-wrap">
        <div className="breadcrumb">
          <span className="bc-link" onClick={() => navigate('/home')}>Inicio</span>
          <span>›</span><span>Mi Recetario</span>
        </div>
        <div className="crud-bar">
          <div><h2>Mi Recetario</h2><p>Tus recetas guardadas en Supabase</p></div>
          <button className="btn-add" onClick={() => { setEditando(null); setModalOpen(true) }}>+ Nueva receta</button>
        </div>
        {loading ? (
          <div className="loading"><div className="spinner"></div></div>
        ) : recetas.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📒</span>
            <p>Aún no tienes recetas.<br />¡Crea tu primera receta!</p>
          </div>
        ) : (
          <div className="cards-grid">
            {recetas.map(r => (
              <RecipeCard key={r.id} recipe={r} tipo="propia"
                onEdit={r => { setEditando(r); setModalOpen(true) }}
                onDelete={eliminar} />
            ))}
          </div>
        )}
      </div>
      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditando(null) }} onSave={guardar} initial={editando} />
      {toast && <div className="toast show">{toast}</div>}
    </>
  )
}