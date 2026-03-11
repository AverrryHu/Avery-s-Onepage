import { motion } from 'framer-motion'
import { Home, Code, Brain, Globe } from 'lucide-react'
import { useLanguage } from './LanguageContext'

const menuItems = [
  { id: 'home', labelKey: 'Intro', icon: Home, descriptionKey: 'About Me' },
  { id: 'projects', labelKey: 'Projects', icon: Code, descriptionKey: 'My Work' },
  { id: 'library', labelKey: 'AI Library', icon: Brain, descriptionKey: 'Resources' },
]

export default function Sidebar({ activeTab, onTabClick, scrolled }) {
  const { language, t, toggleLanguage } = useLanguage()

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 h-16 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dark-base/95 backdrop-blur-2xl border-b border-neon-cyan/20'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-cyan-dim flex items-center justify-center shadow-lg shadow-neon-cyan/30">
            <span className="text-white font-bold text-lg">A</span>
            <div className="absolute inset-0 rounded-xl animate-pulse" style={{ boxShadow: '0 0 15px 2px rgba(6, 182, 212, 0.6), inset 0 0 10px rgba(6, 182, 212, 0.3)' }} />
          </div>
        </motion.div>

        {/* Menu Items */}
        <div className="flex items-center gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id

            return (
              <motion.button
                key={item.id}
                onClick={() => onTabClick(item.id)}
                className={`relative group px-4 py-2 rounded-xl flex items-center gap-2 transition-colors ${
                  isActive
                    ? 'bg-neon-cyan/20 text-neon-cyan'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium hidden sm:block">{t(item.labelKey)}</span>

                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-neon-cyan rounded-full"
                    style={{ boxShadow: '0 0 10px #06b6d4' }}
                  />
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Language Toggle */}
        <motion.button
          onClick={toggleLanguage}
          className="px-3 py-2 rounded-lg border border-neon-cyan/30 flex items-center gap-2 text-neon-cyan hover:bg-neon-cyan/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Globe className="w-4 h-4" />
          <span className="text-xs uppercase">{language}</span>
        </motion.button>
      </div>
    </motion.nav>
  )
}
