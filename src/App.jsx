import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Architecture from './pages/Architecture'
import Pipeline from './pages/Pipeline'
import TechStack from './pages/TechStack'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Architecture />} />
            <Route path="/pipeline" element={<Pipeline />} />
            <Route path="/tech-stack" element={<TechStack />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
