import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

interface NavbarProps {
  onNavigate: (id: string) => void
  activeSection: string
  scrollPercent: number
}

const DESKTOP_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'projects' },
  { label: 'Lab', id: 'tech-dimension' },
]

const FULL_NAV_LINKS = [
  { num: '01', label: 'HERO', id: 'hero', color: '#38BDF8' },
  { num: '02', label: 'ABOUT', id: 'about', color: '#F8FAFC' },
  { num: '03', label: 'SERVICES', id: 'services', color: '#3B82F6' },
  { num: '04', label: 'PROJECTS', id: 'projects', color: '#94A3B8' },
  { num: '05', label: 'PLAYGROUND', id: 'tech-dimension', color: '#38BDF8' },
  { num: '06', label: 'CONTACT', id: 'contact', color: '#F8FAFC' },
]

export function Navbar({ onNavigate, activeSection, scrollPercent }: NavbarProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-5">
        {/* Custom DEGITEX Logo */}
        <button
          type="button"
          onClick={() => go('hero')}
          data-cursor="HOME"
          className="pointer-events-auto group flex items-center gap-3 rounded-full border border-slate-700/80 bg-[#0B0D13]/85 px-4 py-2 backdrop-blur-md transition hover:border-[#38BDF8]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-500 group-hover:rotate-90"
          >
            <polygon points="12,2 22,12 12,22 2,12" stroke="#38BDF8" strokeWidth="2.2" />
            <circle cx="12" cy="12" r="3.5" fill="#F8FAFC" />
          </svg>
          <span className="font-display text-sm font-extrabold tracking-[0.18em] text-[#F8FAFC]">
            DEGITEX
          </span>
        </button>

        {/* Desktop Floating Pill Nav + Scroll Progress */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-slate-700/80 bg-[#0B0D13]/85 p-1.5 backdrop-blur-md lg:flex"
        >
          {DESKTOP_LINKS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`relative rounded-full px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-[#07080C] font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#38BDF8]"
                  />
                )}
                {item.label}
              </button>
            )
          })}

          {/* Compact Scroll Progress Indicator */}
          <div
            className="ml-2 flex items-center gap-2 border-l border-slate-700 pl-3 pr-2"
            aria-label={`Scroll progress ${scrollPercent}%`}
          >
            <div className="h-1 w-12 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full transition-all duration-100"
                style={{
                  width: `${scrollPercent}%`,
                  background: 'linear-gradient(90deg, #1D4ED8, #38BDF8, #F8FAFC)',
                }}
              />
            </div>
            <span className="w-8 font-mono-tech text-[10px] tabular-nums text-slate-400">
              {String(scrollPercent).padStart(2, '0')}%
            </span>
          </div>
        </nav>

        {/* Right Actions: Magnetic Contact + Mobile/Menu Trigger */}
        <div className="pointer-events-auto flex items-center gap-3">
          <MagneticButton
            onClick={() => go('contact')}
            cursorLabel="BUILD"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#38BDF8] hover:text-[#07080C]"
          >
            Contact <ArrowUpRight size={14} />
          </MagneticButton>

          <MagneticButton
            onClick={() => setOpen((v) => !v)}
            cursorLabel={open ? 'CLOSE' : 'MENU'}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-[#0B0D13]/85 text-[#F8FAFC] backdrop-blur-md transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </MagneticButton>
        </div>
      </header>

      {/* Fullscreen Animated Navigation Overlay */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 95% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#090909]/95 px-6 pb-10 pt-24 backdrop-blur-xl sm:px-14"
          >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-2">
              {FULL_NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  data-cursor="JUMP"
                  className="group flex items-baseline justify-between border-b border-white/10 py-3.5 text-left transition hover:border-white/40 sm:py-4"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      className="font-mono-tech text-xs sm:text-sm"
                      style={{ color: item.color }}
                    >
                      /{item.num}
                    </span>
                    <span
                      data-text={item.label}
                      className="glitch-text font-display text-3xl font-extrabold tracking-tight text-[#F8F7F2] transition-transform duration-300 group-hover:translate-x-3 sm:text-6xl"
                    >
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={26}
                    className="text-white/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-[#F8F7F2]"
                  />
                </button>
              ))}
            </div>

            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 font-mono-tech text-xs text-white/50">
              <span>DEGITEX.IN // CREATIVE TECHNOLOGY STUDIO</span>
              <a
                href="mailto:degitextechnolgies@gmail.com"
                className="transition hover:text-[#38BDF8]"
              >
                DEGITEXTECHNOLGIES@GMAIL.COM
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
