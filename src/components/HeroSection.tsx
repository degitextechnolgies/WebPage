import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

interface HeroSectionProps {
  onNavigate: (id: string) => void
  onAccentShift: (color: string) => void
  reducedMotion: boolean
}

const LETTERS = [
  { char: 'D', color: '#F8FAFC' },
  { char: 'E', color: '#38BDF8' },
  { char: 'G', color: '#94A3B8' },
  { char: 'I', color: '#3B82F6' },
  { char: 'T', color: '#CBD5E1' },
  { char: 'E', color: '#38BDF8' },
  { char: 'X', color: '#F8FAFC' },
]

export function HeroSection({ onNavigate, onAccentShift, reducedMotion }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col justify-between px-5 pb-10 pt-28 sm:px-10 sm:pb-12 sm:pt-32"
    >
      {/* Top Editorial Labels */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-700/80 bg-[#0B0D13]/80 px-4 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-slate-200">
            DEGITEX.IN // CREATIVE TECHNOLOGY
          </span>
        </div>

        <span className="hidden font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/55 md:inline">
          MOVE CURSOR TO WARP 3D CORE
        </span>
      </div>

      {/* Vertical Editorial Coordinate (Desktop) */}
      <div
        aria-hidden="true"
        className="writing-vertical pointer-events-none fixed right-5 top-1/2 hidden -translate-y-1/2 font-mono-tech text-[10px] uppercase tracking-[0.35em] text-white/35 xl:block"
      >
        EDITION 2026 // EXPERIMENTAL INTERFACE
      </div>

      {/* Giant DEGITEX Wordmark + Signature Headlines */}
      <div className="mx-auto my-auto flex w-full max-w-7xl flex-col items-start py-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <h1
            className="flex flex-wrap items-center font-display text-[17vw] font-extrabold leading-[0.82] tracking-[-0.045em] sm:text-[14vw] lg:text-[11.5rem]"
            aria-label="DEGITEX"
          >
            {LETTERS.map((item, idx) => (
              <motion.span
                key={idx}
                onMouseEnter={() => onAccentShift(item.color)}
                whileHover={
                  reducedMotion
                    ? undefined
                    : {
                        y: -14,
                        scale: 1.07,
                        rotate: idx % 2 === 0 ? -4 : 4,
                        color: item.color,
                      }
                }
                transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                data-cursor="WARP"
                className="inline-block select-none text-[#F8F7F2] transition-colors duration-200"
              >
                {item.char}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h2 className="font-grotesk text-3xl font-bold uppercase leading-[1.02] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              WE CREATE THE{' '}
              <span className="bg-gradient-to-r from-[#F8FAFC] via-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                UNEXPECTED.
              </span>
            </h2>
            <p className="mt-4 max-w-xl font-sora text-base text-slate-400 sm:text-xl">
              Engineering bold ideas into extraordinary digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <MagneticButton
              onClick={() => onNavigate('projects')}
              cursorLabel="EXPLORE"
              className="inline-flex items-center gap-2 rounded-full bg-[#F8FAFC] px-7 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#07080C] transition hover:bg-[#38BDF8]"
            >
              Explore Work <ArrowUpRight size={15} />
            </MagneticButton>
            <MagneticButton
              onClick={() => onNavigate('about')}
              cursorLabel="STORY"
              className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-[#0B0D13]/80 px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#F8FAFC] backdrop-blur-md transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              Our Manifesto
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator & Rotating Stamp */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-slate-800 pt-5">
        <div className="flex items-center gap-2">
          {['#38BDF8', '#2563EB', '#1D4ED8', '#CBD5E1', '#64748B'].map((hex) => (
            <button
              key={hex}
              type="button"
              onMouseEnter={() => onAccentShift(hex)}
              onClick={() => onAccentShift(hex)}
              aria-label={`Shift 3D aura to ${hex}`}
              className="h-4 w-4 rounded-full border border-slate-600 transition-transform hover:scale-125"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('about')}
          data-cursor="SCROLL"
          className="inline-flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.22em] text-slate-400 transition hover:text-[#38BDF8]"
        >
          <span>Scroll To Enter</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25">
            <ArrowDown size={14} className="animate-bounce" />
          </span>
        </button>
      </div>
    </section>
  )
}
