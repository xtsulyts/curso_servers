import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Modules from './pages/Modules'
import Ruta from './pages/Ruta'
import Commands from './pages/Commands'

function App() {
  return (
    <div className="min-h-screen bg-[#0a0f1e]">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/modulos" element={<Modules />} />
          <Route path="/ruta" element={<Ruta />} />
          <Route path="/comandos" element={<Commands />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
