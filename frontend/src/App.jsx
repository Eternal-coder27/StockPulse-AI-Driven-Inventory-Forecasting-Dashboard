import { useState } from 'react' // <-- We imported useState!
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AuthModal from './components/AuthModal' // <-- We imported your new Modal!
import Dashboard from './pages/Dashboard'

function App() {
  // THE MASTER SWITCH: False = hidden, True = visible
  const [isAuthOpen, setIsAuthOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white flex flex-col transition-colors duration-300">
      
      {/* We pass the switch's "ON" button to the Navbar */}
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />
      
      <main className="flex-grow flex flex-col pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>

      {/* If the switch is True, render the Modal. We pass the "OFF" button to the Modal */}
      {isAuthOpen && <AuthModal onClose={() => setIsAuthOpen(false)} />}

    </div>
  )
}

export default App