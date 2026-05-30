import { motion } from 'framer-motion'
import { Sparkles, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`sticky top-0 z-50 bg-jade-green/95 backdrop-blur-sm transition-shadow duration-200 ${scrolled ? 'shadow-[var(--shadow-card)]' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          <Sparkles size={22} className="text-golden-amber transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-display text-xl font-bold text-linen-mist tracking-tight">
            CreativeHub
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {['Events', 'Artists', 'Dashboard', 'About'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-body font-medium text-soft-sage hover:text-linen-mist transition-colors duration-150"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-soft-sage hover:text-linen-mist">
            Sign In
          </Button>
          <Button variant="primary" size="sm">
            Get Tickets
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-linen-mist p-2"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden bg-deep-forest px-6 py-4 flex flex-col gap-4"
        >
          {['Events', 'Artists', 'Dashboard', 'About'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-body text-soft-sage hover:text-linen-mist transition-colors"
            >
              {link}
            </a>
          ))}
          <Button variant="primary" size="sm" fullWidth>
            Get Tickets
          </Button>
        </motion.div>
      )}
    </motion.header>
  )
}
