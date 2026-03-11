import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import HomePage from './components/HomePage'
import Projects from './components/Projects'
import AILibrary from './components/AILibrary'
import Background from './components/Background'
import { LanguageProvider } from './components/LanguageContext'

function AppContent() {
  const [activeTab, setActiveTab] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  // Click ripple effect
  const handleClick = useCallback((e) => {
    const ripple = document.createElement('div')
    ripple.className = 'ripple'
    ripple.style.left = `${e.clientX}px`
    ripple.style.top = `${e.clientY}px`
    document.body.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 800)
  }, [])

  useEffect(() => {
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [handleClick])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    const handleNavigate = (e) => {
      setActiveTab(e.detail)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('navigate', handleNavigate)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('navigate', handleNavigate)
    }
  }, [])

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />
      case 'projects':
        return <Projects />
      case 'library':
        return <AILibrary />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen">
      <Background />

      <Sidebar
        activeTab={activeTab}
        onTabClick={setActiveTab}
        scrolled={scrolled}
      />

      <main className="relative z-10 pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

// Helper component for animations
function AnimatePresence({ children, mode }) {
  return <>{children}</>
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App
