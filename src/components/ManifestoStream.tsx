import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type DeviceTier } from '../utils/webgl'

gsap.registerPlugin(ScrollTrigger)

interface ManifestoStreamProps {
  tier: DeviceTier
  reducedMotion: boolean
  onAccentShift: (color: string) => void
}

const SLIDES = [
  {
    index: '01 / BREAK THE MOLD',
    headline: 'NO TEMPLATES. NO SAFE GRIDS.',
    sub: 'Every interface is sculpted from raw code, custom shaders, and kinetic physics.',
    color: '#38BDF8',
  },
  {
    index: '02 / REAL-TIME WEBGL',
    headline: '60 FPS DIGITAL SURREALISM.',
    sub: 'Procedural geometry, instanced particle fields, and liquid chrome running in your browser.',
    color: '#F8FAFC',
  },
  {
    index: '03 / INTELLIGENT SYSTEMS',
    headline: 'AI + HARDWARE + SOFTWARE.',
    sub: 'From edge computer vision on Jetson to full-stack platforms and interactive 3D worlds.',
    color: '#3B82F6',
  },
  {
    index: '04 / PURE VELOCITY',
    headline: 'ENGINEERED TO DISRUPT.',
    sub: 'Built in India for global brands and builders who refuse to look ordinary.',
    color: '#94A3B8',
  },
]

export function ManifestoStream({
  tier,
  reducedMotion,
  onAccentShift,
}: ManifestoStreamProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track || reducedMotion || tier === 'mobile') return

    const ctx = gsap.context(() => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth)

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 800)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              SLIDES.length - 1,
              Math.floor(self.progress * SLIDES.length)
            )
            onAccentShift(SLIDES[idx].color)
          },
        },
      })
    }, section)

    return () => ctx.revert()
  }, [tier, reducedMotion, onAccentShift])

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-y border-white/10 bg-[#090909]/70 backdrop-blur-[2px]"
    >
      {/* Kinetic Marquee Header */}
      <div className="border-b border-slate-800 py-3">
        <div className="animate-marquee flex items-center gap-8 font-mono-tech text-xs uppercase tracking-[0.28em] text-slate-500">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-[#38BDF8]">EXPERIMENTAL DIMENSION</span>
              <span>//</span>
              <span className="text-[#F8FAFC]">DEGITEX STUDIO</span>
              <span>//</span>
              <span className="text-slate-400">PRECISION ENGINEERING</span>
              <span>//</span>
            </span>
          ))}
        </div>
      </div>

      {/* Horizontal Track on Desktop/Tablet, Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className={
          tier === 'mobile' || reducedMotion
            ? 'flex flex-col gap-12 px-5 py-16'
            : 'flex min-h-[82vh] w-max items-center'
        }
      >
        {SLIDES.map((slide) => (
          <div
            key={slide.index}
            onMouseEnter={() => onAccentShift(slide.color)}
            className={
              tier === 'mobile' || reducedMotion
                ? 'rounded-3xl border border-white/15 bg-[#090909]/80 p-7'
                : 'flex h-full w-[88vw] max-w-5xl shrink-0 flex-col justify-center px-12 sm:px-20'
            }
          >
            <span
              className="mb-4 inline-block font-mono-tech text-xs font-bold uppercase tracking-[0.28em]"
              style={{ color: slide.color }}
            >
              {slide.index}
            </span>
            <h2
              data-text={slide.headline}
              className="glitch-text font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {slide.headline}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-xl">
              {slide.sub}
            </p>
            <div
              className="mt-8 h-1 w-28 rounded-full"
              style={{ backgroundColor: slide.color }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
