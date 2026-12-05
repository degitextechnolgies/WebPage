import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import deekshithPhoto from '../assets/deekshith-bharadwaj.jpg'
import abhishekPhoto from '../assets/abhishek-mc.jpg'

const TEAM_MEMBERS = [
  {
    name: 'Abhishek MC',
    role: 'DEVELOPMENT TEAM',
    photo: abhishekPhoto,
    bio: 'Software engineering, system architecture, and creative technology development across web applications, AI workflows, and embedded solutions.',
  },
  {
    name: 'Deekshith Bharadwaj',
    role: 'DEVELOPMENT TEAM',
    photo: deekshithPhoto,
    bio: 'Core engineering & product development across full-stack web platforms, interactive 3D interfaces, applied AI systems, and hardware-integrated prototypes.',
  },
]

interface AboutSectionProps {
  onNavigate: (id: string) => void
  onAccentShift: (color: string) => void
  reducedMotion: boolean
}

const FLOATING_TAGS = [
  { label: 'WEBGL & SHADERS', color: '#2563EB' },
  { label: 'AI & COMPUTER VISION', color: '#38BDF8' },
  { label: 'FULL-STACK SYSTEMS', color: '#475569' },
  { label: 'IOT & ROBOTICS', color: '#07080C' },
]

export function AboutSection({
  onNavigate,
  onAccentShift,
  reducedMotion,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const xShift = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [60, -60])

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseEnter={() => onAccentShift('#38BDF8')}
      className="relative z-10 overflow-hidden bg-[#F1F5F9] px-5 py-24 text-[#07080C] sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Asymmetric Metadata Row */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-slate-300 pb-6">
          <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#2563EB]">
            02 // ABOUT DEGITEX
          </span>
          <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-slate-600">
            CREATIVE TECHNOLOGY &amp; SOFTWARE STUDIO
          </span>
        </div>

        {/* Oversized Editorial Statement */}
        <div className="relative">
          <motion.h2
            style={{ x: xShift }}
            className="font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-[#090909] sm:text-7xl lg:text-[7.2rem]"
          >
            NOT HERE TO BE{' '}
            <span className="text-stroke-dark">ORDINARY.</span>
          </motion.h2>
        </div>

        {/* Asymmetrical Composition: Artwork + Floating Labels + Concise Authentic Narrative */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Abstract Kinetic Visual Artwork */}
          <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-3xl bg-[#07080C] p-8 text-[#F8FAFC] lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute -left-10 -top-10 h-44 w-44 rounded-full bg-[#2563EB] opacity-40 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -right-10 h-44 w-44 rounded-full bg-[#38BDF8] opacity-30 blur-3xl"
            />
            <div className="relative flex flex-col items-center text-center">
              <svg
                width="130"
                height="130"
                viewBox="0 0 140 140"
                className="animate-slow-spin mb-5"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="degitex-circle-path"
                    d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                  />
                </defs>
                <circle cx="70" cy="70" r="24" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
                <circle cx="70" cy="70" r="6" fill="#F8FAFC" />
                <text
                  fill="#CBD5E1"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="3.4"
                >
                  <textPath href="#degitex-circle-path">
                    DEGITEX • EXPERIMENTAL • ENGINEERING •
                  </textPath>
                </text>
              </svg>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#38BDF8]">
                DESIGN × CODE × HARDWARE
              </span>
            </div>
          </div>

          {/* Editorial Copy + Floating Discipline Tags */}
          <div className="flex flex-col gap-7 lg:col-span-7 lg:pl-8">
            <p className="font-sora text-xl font-semibold leading-snug text-[#090909] sm:text-3xl">
              DEGITEX is a creative technology studio building custom software, interactive web
              worlds, applied AI systems, and connected hardware prototypes.
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-[#090909]/75 sm:text-lg">
              We reject cookie-cutter templates and safe corporate patterns. Every product we build
              is engineered from first principles—combining tactile visual craft with production
              code across web, mobile, cloud, and edge intelligence.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {FLOATING_TAGS.map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center gap-2 rounded-full border border-[#090909]/15 bg-white px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[#090909] shadow-sm"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tag.color }}
                  />
                  {tag.label}
                </span>
              ))}
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 rounded-full bg-[#07080C] px-7 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#F8FAFC] transition hover:bg-[#2563EB]"
              >
                Explore Capabilities <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Development Team */}
        <div className="mt-20 border-t border-slate-300 pt-14">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#2563EB]">
              DEVELOPMENT TEAM
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-slate-500">
              DEGITEX ENGINEERING
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="group flex flex-col gap-6 overflow-hidden rounded-3xl border border-slate-300 bg-[#07080C] p-6 text-[#F8FAFC] sm:flex-row sm:items-center sm:p-7"
              >
                <div className="w-full shrink-0 sm:w-44">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0D13]">
                    <img
                      src={member.photo}
                      alt={`${member.name} — ${member.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                    {member.role}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F8FAFC] sm:text-3xl">
                    {member.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
