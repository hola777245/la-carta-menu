import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Welcome from './pages/Welcome'
import Home from './pages/Home'
import Lista from './pages/Lista'
import Detalle from './pages/Detalle'
import Recetario from './pages/Recetario'
import Buscar from './pages/Buscar'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Home />} />
        <Route path="/comida" element={<Lista />} />
        <Route path="/bebidas" element={<Lista />} />
        <Route path="/detalle/:tipo/:id" element={<Detalle />} />
        <Route path="/recetario" element={<Recetario />} />
        <Route path="/buscar" element={<Buscar />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}