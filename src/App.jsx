import { useState } from 'react'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Docs from './pages/Docs'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'docs':
        return <Docs />
      default:
        return <Home />
    }
  }

  return (
    <div className="app">
      <Navigation 
        currentPage={currentPage} 
        onPageChange={setCurrentPage} 
      />
      <main className="main-content">
        {renderCurrentPage()}
      </main>
    </div>
  )
}

export default App
