import { useNavigate } from 'react-router-dom'

function Stars({ rating }) {
  const num = Number(rating) || 4.5
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => <span key={i} className={`star ${i <= Math.floor(num) ? '' : 'empty'}`}>★</span>)}
      <span className="rating-num">{num.toFixed(1)}</span>
    </div>
  )
}

export default function RecipeCard({ recipe, tipo, onEdit, onDelete }) {
  const navigate = useNavigate()
  const tipoNav = tipo === 'bebidas' ? 'bebida' : tipo
  const tagClass = tipoNav === 'comida' ? 'tag-comida' : tipoNav === 'bebida' ? 'tag-bebida' : 'tag-propia'
  const tagLabel = tipoNav === 'comida' ? 'Platillo' : tipoNav === 'bebida' ? 'Bebida' : 'Mi receta'

  return (
    <div className="recipe-card" onClick={() => navigate(`/detalle/${tipoNav}/${recipe.id}`)}>
      <div className="card-img"><span>{recipe.emoji || '🍽️'}</span></div>
      <div className="card-body">
        <span className={`card-tag ${tagClass}`}>{tagLabel}</span>
        <div className="card-title">{recipe.nombre}</div>
        <div className="card-origin">📍 {recipe.origen}</div>
        <Stars rating={recipe.rating} />
        {tipo === 'propia' && (
          <div className="card-actions" onClick={e => e.stopPropagation()}>
            <button className="btn-edit" onClick={() => onEdit(recipe)}>✏️ Editar</button>
            <button className="btn-del" onClick={() => onDelete(recipe.id)}>🗑️ Borrar</button>
          </div>
        )}
      </div>
    </div>
  )
}