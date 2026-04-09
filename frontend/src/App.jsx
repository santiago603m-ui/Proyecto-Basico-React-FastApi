import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tareas, setTareas] = useState([])
  const [nuevaTarea, setNuevaTarea] = useState("")
  const API_URL = 'https://studious-space-chainsaw-q7g7x9g6rxpjc9q9g-8000.app.github.dev/tareas'

  const cargarTareas = async () => {
    try {
      const res = await fetch(API_URL)
      const data = await res.json()
      setTareas(data)
    } catch (error) {
      console.error("Error al cargar:", error)
    }
  }

  useEffect(() => {
    cargarTareas()
  }, [])

  const agregarTarea = async () => {
    if (!nuevaTarea) return
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ texto: nuevaTarea }) 
    })
    setNuevaTarea("")
    cargarTareas() 
  }

  const eliminarTarea = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    cargarTareas()
  }

  return (
    <div className="App">
      <h1>Lista De Tareas Con BD</h1>
      <div className="input-container">
        <input 
          type="text" 
          value={nuevaTarea} 
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Escribe una tarea y presiona Enter..."
          onKeyPress={(e) => e.key === 'Enter' && agregarTarea()}
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      <ul>
        {tareas.map(t => (
          <li key={t.id}>
            <span>{t.texto}</span>
            <button className="delete-btn" onClick={() => eliminarTarea(t.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App