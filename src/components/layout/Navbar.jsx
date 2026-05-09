import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, ChevronDown,
  Home, Building2, Layers, LayoutGrid, Users, CalendarCheck,
} from 'lucide-react'
import Logo from '../common/Logo'

const navLinks = [
  { label: 'Home',       path: '/',           icon: Home       },
  {
    label: 'Company',    icon: Building2,
    children: [
      { label: 'About Us',     path: '/about'        },
      { label: 'Case Studies', path: '/case-studies' },
      { label: 'Testimonials', path: '/testimonials' },
      { label: 'Blog',         path: '/blog'         },
    ],
  },
  {
    label: 'Services',   icon: Layers,
    children: [
      { label: 'All Services',        path: '/services'           },
      { label: 'Technical Support',   path: '/tech-support'       },
      { label: 'BPO Solutions',       path: '/bpo-solutions'      },
      { label: 'Customer Support',    path: '/customer-support'   },
      { label: 'AI Assisted Support', path: '/ai-support'         },
      { label: 'Virtual Assistance',  path: '/virtual-assistance' },
      { label: 'Cloud Support',       path: '/cloud-support'      },
    ],
  },
  { label: 'Industries', path: '/industries',  icon: LayoutGrid },
  { label: 'Careers',    path: '/careers',     icon: Users      },
]

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false)
  const [mobileOpen,     setMobileOpen]     = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false); setActiveDropdown(null) }, [location])

  useEffect(() => {
    const handler = (e) => { if (!e.target.closest('[data-dropdown]')) setActiveDropdown(null) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const pillBase = scrolled
    ? 'bg-white/95 backdrop-blur-xl border border-gray-200/90 shadow-xl shadow-black/12 transition-all duration-300'
    : 'bg-white/10 backdrop-blur-md border border-white/15 shadow-lg shadow-black/20 transition-all duration-300'

  const logoClass = scrolled
    ? 'flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-gray-200/90 shadow-xl shadow-black/12 transition-all duration-300'
    : 'flex items-center gap-2.5 px-4 py-2.5 rounded-2xl transition-all duration-300'

  const ctaClass = scrolled
    ? 'flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 active:scale-95 transition-all duration-200 cursor-pointer shadow-lg shadow-black/20 whitespace-nowrap'
    : 'flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white text-sm font-semibold active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20'


  return (
    <>
      {/* ════════════════════════════════════════
          DESKTOP — 3-part floating layout
      ════════════════════════════════════════ */}
      <div className="fixed top-5 left-0 right-0 z-[999] hidden lg:block pointer-events-none">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">

          {/* ── LEFT: Logo pill ── */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0,   opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="pointer-events-auto"
          >
            <Link to="/" className={logoClass}>
              <Logo size="md" />
            </Link>
          </motion.div>

          {/* ── CENTER: Nav pill ── */}
          <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0,   opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="pointer-events-auto"
          >
            <div className={`flex items-center gap-0.5 px-2 py-2 rounded-2xl ${pillBase}`}>
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  data-dropdown
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setTimeout(() => setActiveDropdown(null), 130)}
                >
                  {link.children ? (
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === link.label ? null : link.label)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap
                        ${activeDropdown === link.label
                          ? scrolled ? 'bg-gray-100 text-gray-900' : 'bg-white/15 text-white'
                          : scrolled ? 'text-gray-500 hover:bg-gray-100 hover:text-gray-900' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                    >
                      <link.icon className="w-3.5 h-3.5" />
                      {link.label}
                      <ChevronDown className={`w-3 h-3 opacity-50 transition-transform duration-200 ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap
                        ${location.pathname === link.path
                          ? scrolled ? 'bg-gray-900 text-white' : 'bg-white/20 text-white font-semibold'
                          : scrolled ? 'text-gray-500 hover:bg-gray-100 hover:text-gray-900' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
                    >
                      <link.icon className="w-3.5 h-3.5" />
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.children && (
                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 z-[9999] ${link.label === 'Services' ? 'w-60' : 'w-52'}`}>
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1   }}
                            exit={{   opacity: 0, y: 6, scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                            className="bg-white rounded-2xl border border-gray-100 shadow-2xl shadow-black/10 overflow-hidden"
                          >
                            <div className="h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                            {link.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                onClick={() => setActiveDropdown(null)}
                                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/60 transition-all border-b border-gray-50 last:border-0 font-medium"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>
          </motion.nav>

          {/* ── RIGHT: CTA pill ── */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0,  opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="pointer-events-auto"
          >
            <Link to="/contact" className={ctaClass}>
              <CalendarCheck className="w-4 h-4" />
              Book a Call
            </Link>
          </motion.div>

        </div>
      </div>

      {/* ════════════════════════════════════════
          MOBILE — compact top bar
      ════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="fixed top-0 left-0 right-0 z-[999] lg:hidden bg-white/96 backdrop-blur-xl border-b border-gray-200 shadow-sm"
      >
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/"><Logo size="sm" /></Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileOpen
                ? <motion.div key="x"    initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90  }}><X    className="w-5 h-5 text-gray-700" /></motion.div>
                : <motion.div key="menu" initial={{ rotate:  90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}><Menu className="w-5 h-5 text-gray-700" /></motion.div>}
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{   opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden bg-white border-t border-gray-100 shadow-lg"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.label}>
                    {link.children ? (
                      <>
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === link.label ? null : link.label)}
                          className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all cursor-pointer text-sm font-medium"
                        >
                          <span className="flex items-center gap-2">
                            <link.icon className="w-4 h-4 opacity-60" />{link.label}
                          </span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === link.label && (
                            <motion.div
                              initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                              className="overflow-hidden pl-4"
                            >
                              {link.children.map(child => (
                                <Link key={child.path} to={child.path}
                                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link to={link.path}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                          location.pathname === link.path
                            ? 'text-indigo-600 bg-indigo-50 font-semibold'
                            : 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'}`}
                      >
                        <link.icon className="w-4 h-4 opacity-60" />{link.label}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-3 border-t border-gray-100">
                  <Link to="/contact"
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-all cursor-pointer">
                    <CalendarCheck className="w-4 h-4" />Book a Call
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
