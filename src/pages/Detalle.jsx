import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import { supabase } from '../lib/supabase'

function Stars({ rating }) {
  const num = Number(rating) || 4.5
  return (
    <div className="stars" style={{ justifyContent: 'center', marginTop: '8px' }}>
      {[1,2,3,4,5].map(i => <span key={i} className={`star ${i <= Math.floor(num) ? '' : 'empty'}`}>★</span>)}
      <span className="rating-num">{num.toFixed(1)}</span>
    </div>
  )
}

export default function Detalle() {
  const { tipo, id } = useParams()
  const navigate = useNavigate()
  const [receta, setReceta] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const tabla = tipo === 'propia' ? 'recetas_usuario' : 'recetas_publicas'
    supabase.from(tabla).select('*').eq('id', id).single().then(({ data }) => {
      setReceta(data)
      setLoading(false)
    })
  }, [id, tipo])

  if (loading) return <><Header /><div className="loading"><div className="spinner"></div></div></>
  if (!receta) return <><Header /><div className="list-wrap"><p>Receta no encontrada.</p></div></>

  const tagClass = tipo === 'comida' ? 'tag-comida' : tipo === 'bebida' ? 'tag-bebida' : 'tag-propia'
  const tagLabel = tipo === 'comida' ? 'Platillo' : tipo === 'bebida' ? 'Bebida' : 'Mi receta'
  const backPath = tipo === 'propia' ? '/recetario' : tipo === 'bebida' ? '/bebidas' : '/comida'
  const ingredientes = Array.isArray(receta.ingredientes) ? receta.ingredientes : []
  const pasos = Array.isArray(receta.pasos) ? receta.pasos : []

  return (
    <>
      <Header />
      <div className="detail-wrap">
        <div className="breadcrumb">
          <span className="bc-link" onClick={() => navigate('/home')}>Inicio</span>
          <span>›</span>
          <span className="bc-link" onClick={() => navigate(backPath)}>
            {tipo === 'comida' ? 'Comida' : tipo === 'bebida' ? 'Bebidas' : 'Mi Recetario'}
          </span>
          <span>›</span>
          <span>{receta.nombre}</span>
        </div>
        <div style={{ textAlign: 'center', padding: '36px 20px 28px', borderBottom: '1px solid var(--gris)', marginBottom: '32px' }}>
          <div style={{ fontSize: '5rem', marginBottom: '16px' }}>{receta.emoji || '🍽️'}</div>
          <span className={`card-tag ${tagClass}`}>{tagLabel} &nbsp;·&nbsp; 📍 {receta.origen}</span>
          <h1 className="detail-title" style={{ marginTop: '14px' }}>{receta.nombre}</h1>
          <Stars rating={receta.rating} />
          {receta.porciones && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '14px', background: 'var(--verde-pale)', padding: '8px 20px', borderRadius: '50px', color: 'var(--verde)', fontWeight: '700', fontSize: '.95rem' }}>
              👥 Rinde para {receta.porciones} personas
            </div>
          )}
        </div>
        {receta.descripcion && (
          <div style={{ background: 'var(--crema)', borderRadius: '14px', padding: '20px 26px', maxWidth: '740px', margin: '0 auto 36px', borderLeft: '4px solid var(--verde)', color: 'var(--texto-sec)', lineHeight: '1.75', fontStyle: 'italic' }}>
            {receta.descripcion}
          </div>
        )}
        <div className="detail-grid">
          <div>
            <div className="ingr-list">
              <h4>🛒 Ingredientes {receta.porciones && <span style={{ fontWeight: '400', fontSize: '.8rem', color: 'var(--texto-sec)' }}>(para {receta.porciones} personas)</span>}</h4>
              {ingredientes.map((ing, i) => {
                const esObj = typeof ing === 'object' && ing !== null
                const cantidad = esObj ? (ing.cantidad || '') : ''
                const unidad = esObj ? (ing.unidad || '') : ''
                const nombre = esObj ? (ing.ingrediente || '') : String(ing)
                return (
                  <div key={i} className="ingr-item">
                    <span className="ingr-dot"></span>
                    <span>
                      {cantidad && cantidad !== 'al gusto' && <strong style={{ color: 'var(--verde)', marginRight: '4px' }}>{cantidad}{unidad ? ` ${unidad}` : ''}</strong>}
                      {cantidad === 'al gusto' && <strong style={{ color: 'var(--dorado)', marginRight: '4px' }}>al gusto</strong>}
                      {nombre}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
          <div>
            <h3 className="steps-title">👨‍🍳 Preparación paso a paso</h3>
            {pasos.map((paso, i) => (
              <div key={i} className="step">
                <div className="step-num">{i + 1}</div>
                <div className="step-text">{paso}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}