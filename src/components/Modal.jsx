import { useState, useEffect } from 'react'

export default function Modal({ open, onClose, onSave, initial }) {
  const [form, setForm] = useState({ nombre: '', origen: '', emoji: '', descripcion: '', porciones: '', ingredientes: '', pasos: '' })

  useEffect(() => {
    if (initial) {
      const ingr = Array.isArray(initial.ingredientes)
        ? initial.ingredientes.map(i => typeof i === 'object' ? `${i.cantidad} ${i.unidad} ${i.ingrediente}`.trim() : i).join('\n')
        : ''
      setForm({
        nombre: initial.nombre || '', origen: initial.origen || '',
        emoji: initial.emoji || '', descripcion: initial.descripcion || '',
        porciones: initial.porciones ? String(initial.porciones) : '',
        ingredientes: ingr, pasos: (initial.pasos || []).join('\n'),
      })
    } else {
      setForm({ nombre: '', origen: '', emoji: '', descripcion: '', porciones: '', ingredientes: '', pasos: '' })
    }
  }, [initial, open])

  if (!open) return null

  function handleSave() {
    if (!form.nombre.trim() || !form.origen.trim()) { alert('Nombre y origen son obligatorios'); return }
    onSave({
      nombre: form.nombre.trim(), origen: form.origen.trim(),
      emoji: form.emoji.trim() || '📝', descripcion: form.descripcion.trim(),
      porciones: parseInt(form.porciones) || null,
      ingredientes: form.ingredientes.split('\n').filter(s => s.trim()).map(l => ({ cantidad: '', unidad: '', ingrediente: l.trim() })),
      pasos: form.pasos.split('\n').filter(s => s.trim()),
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{initial ? 'Editar receta' : 'Nueva receta'}</h3>
        {[
          { label: 'Nombre del platillo *', key: 'nombre', placeholder: 'Ej: Pozole de mi abuela' },
          { label: 'Origen / Estado *', key: 'origen', placeholder: 'Ej: Guerrero, México' },
          { label: 'Emoji', key: 'emoji', placeholder: '🍲' },
          { label: 'Porciones (personas)', key: 'porciones', placeholder: '4', type: 'number' },
        ].map(({ label, key, placeholder, type }) => (
          <div className="field" key={key}>
            <label>{label}</label>
            <input type={type || 'text'} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} />
          </div>
        ))}
        {[
          { label: 'Descripción breve', key: 'descripcion', placeholder: 'Describe este platillo...' },
          { label: 'Ingredientes (uno por línea)', key: 'ingredientes', placeholder: '500g maíz\n1 cebolla' },
          { label: 'Pasos de preparación (uno por línea)', key: 'pasos', placeholder: 'Paso 1...\nPaso 2...' },
        ].map(({ label, key, placeholder }) => (
          <div className="field" key={key}>
            <label>{label}</label>
            <textarea value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} />
          </div>
        ))}
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button className="btn-save" onClick={handleSave}>Guardar receta</button>
        </div>
      </div>
    </div>
  )
}