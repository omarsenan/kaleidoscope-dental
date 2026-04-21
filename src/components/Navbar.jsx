import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home',       to: '/' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'About',      to: '/about' },
  { label: 'Pricing',    to: '/pricing' },
  { label: 'Contact',    to: '/contact' },
]

// Pages whose hero sections have a dark teal background — nav text must be white when unscrolled
const DARK_HERO_PAGES = ['/pricing', '/contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // When the mobile menu is open it has a white bg — always use the dark logo in that case
  const onDark = !scrolled && !menuOpen && DARK_HERO_PAGES.includes(location.pathname)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_24px_rgba(5,30,39,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-18 py-4">

            {/* Logo */}
            <Link to="/" className="flex items-center" aria-label="Kaleidoscope Dental Specialists home">
              <img
                src={onDark ? '/logo-gold.svg' : '/logo-grey.svg'}
                alt="Kaleidoscope Dental Specialists"
                className="h-9 w-auto transition-opacity duration-300"
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `relative px-4 py-2 font-sans text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer
                    after:absolute after:bottom-0 after:left-4 after:right-4 after:h-px after:transition-transform after:duration-300
                    ${onDark
                      ? `after:bg-gold-300 ${isActive ? 'text-white after:scale-x-100' : 'text-white/70 hover:text-white after:scale-x-0 hover:after:scale-x-100'}`
                      : `after:bg-gold-500 ${isActive ? 'text-teal-900 after:scale-x-100' : 'text-teal-700 hover:text-teal-900 after:scale-x-0 hover:after:scale-x-100'}`
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="https://wa.me/447745325295"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Kaleidoscope Dental"
                className={`p-2 cursor-pointer transition-colors duration-200 ${
                  onDark ? 'text-white/70 hover:text-white' : 'text-teal-700 hover:text-teal-900'
                }`}
              >
                <WhatsAppIcon />
              </a>
              <Link to="/contact" className="btn-primary text-xs px-5 py-3">
                Book Consultation
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              className={`md:hidden p-2 cursor-pointer transition-colors duration-200 ${
                onDark ? 'text-white' : 'text-teal-900'
              }`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="fixed inset-0 z-40 bg-white flex flex-col"
          >
            <div className="h-[72px]" />
            <nav className="flex flex-col px-8 pt-8 gap-1" aria-label="Mobile navigation">
              {navLinks.map(({ label, to }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block py-4 border-b border-cream-warm font-serif text-2xl font-medium transition-colors duration-200 cursor-pointer
                      ${isActive ? 'text-teal-900' : 'text-teal-700 hover:text-teal-900'}`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="px-8 mt-8 flex flex-col gap-3">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary justify-center text-sm"
              >
                Book Consultation
              </Link>
              <a
                href="https://wa.me/447745325295"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline justify-center text-sm"
              >
                <WhatsAppIcon className="text-green-600" />
                Message on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function WhatsAppIcon({ className = '' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className={`text-green-500 ${className}`} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
