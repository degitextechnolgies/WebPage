import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Search } from 'lucide-react'
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from '../projectsData'
import { MagneticButton } from './MagneticButton'

const CATEGORY_COLORS: Record<ProjectCategory, string> = {
  'AI & Vision': '#38BDF8',
  'Software & Web': '#3B82F6',
  'IoT & Hardware': '#94A3B8',
  Robotics: '#F8FAFC',
  'Demo & Web': '#60A5FA',
  Experimental: '#CBD5E1',
}

interface ProjectsGalleryProps {
  onAccentShift: (color: string) => void
  onOpenProject: (id: string) => void
  reducedMotion: boolean
}

export function ProjectsGallery({
  onAccentShift,
  onOpenProject,
  reducedMotion,
}: ProjectsGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Featured' | ProjectCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [spotlightId, setSpotlightId] = useState<string>(PROJECTS[0].id)
  const [showAll, setShowAll] = useState(false)

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: PROJECTS.length,
      Featured: PROJECTS.filter((p) => p.featured).length,
    }
    for (const p of PROJECTS) {
      counts[p.category] = (counts[p.category] || 0) + 1
    }
    return counts
  }, [])

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      if (selectedCategory === 'Featured' && !p.featured) return false
      if (
        selectedCategory !== 'All' &&
        selectedCategory !== 'Featured' &&
        p.category !== selectedCategory
      ) {
        return false
      }
      if (!q) return true
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q)) ||
        (p.highlight?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [selectedCategory, searchQuery])

  const visibleList = useMemo(() => {
    if (showAll || selectedCategory !== 'All' || searchQuery.trim()) return filtered
    return filtered.slice(0, 10)
  }, [filtered, showAll, selectedCategory, searchQuery])

  const spotlight = useMemo(() => {
    return filtered.find((p) => p.id === spotlightId) ?? filtered[0] ?? PROJECTS[0]
  }, [filtered, spotlightId])

  const spotlightColor = CATEGORY_COLORS[spotlight.category]

  return (
    <section id="projects" className="relative z-10 px-5 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[#38BDF8]">
              04 // IMMERSIVE ARCHIVE ({PROJECTS.length} BUILDS)
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F8FAFC] sm:text-6xl">
              SELECTED{' '}
              <span className="text-stroke-chaos">PROJECTS</span>
            </h2>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search
              size={15}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/45"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack, AI, PCB, React..."
              aria-label="Search projects"
              className="w-full rounded-full border border-white/15 bg-[#090909]/80 py-2.5 pl-10 pr-4 font-mono-tech text-xs text-white placeholder:text-white/40 focus:border-[#00E5FF] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-12 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat)
                  setShowAll(false)
                }}
                data-cursor="FILTER"
                className={`rounded-full border px-4 py-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] transition ${
                  active
                    ? 'border-[#38BDF8] bg-[#38BDF8] font-bold text-[#07080C]'
                    : 'border-slate-700 bg-[#0B0D13]/70 text-slate-400 hover:border-slate-400 hover:text-white'
                }`}
              >
                {cat} ({categoryCounts[cat] ?? 0})
              </button>
            )
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-white/15 bg-[#090909]/80 p-12 text-center">
            <p className="font-mono-tech text-sm text-white/60">
              No projects match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('All')
              }}
              className="mt-4 rounded-full border border-[#00E5FF] px-5 py-2 font-mono-tech text-xs uppercase tracking-widest text-[#00E5FF]"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Asymmetrical 3D Perspective Spotlight Stage */}
            <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <motion.div
                key={spotlight.id}
                initial={reducedMotion ? false : { opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                onClick={() => onOpenProject(spotlight.id)}
                data-cursor="OPEN"
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0B0D13]/95 p-7 backdrop-blur-xl transition hover:border-[#38BDF8]/70 sm:p-9"
                style={{
                  boxShadow: `0 25px 80px -20px ${spotlightColor}33`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-35 blur-3xl transition duration-500 group-hover:opacity-60"
                  style={{ backgroundColor: spotlightColor }}
                />

                <div className="relative flex items-center justify-between font-mono-tech text-xs">
                  <span style={{ color: spotlightColor }}>
                    #{spotlight.number} // {spotlight.category}
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-0.5 text-[10px] uppercase tracking-widest text-white/80">
                    {spotlight.status}
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-4xl">
                  {spotlight.title}
                </h3>

                {spotlight.highlight && (
                  <p
                    className="relative mt-3 font-mono-tech text-xs font-bold uppercase tracking-[0.16em]"
                    style={{ color: spotlightColor }}
                  >
                    {spotlight.highlight}
                  </p>
                )}

                <p className="relative mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
                  {spotlight.summary}
                </p>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {spotlight.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[11px] text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white/60">
                    Click for Full Architecture
                  </span>
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#090909] transition-transform group-hover:rotate-45"
                    style={{ backgroundColor: spotlightColor }}
                  >
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Interactive Kinetic Project Index */}
            <div className="flex flex-col lg:col-span-7">
              {visibleList.map((project) => {
                const isSelected = project.id === spotlight.id
                const color = CATEGORY_COLORS[project.category]
                return (
                  <button
                    key={project.id}
                    type="button"
                    onMouseEnter={() => {
                      setSpotlightId(project.id)
                      onAccentShift(color)
                    }}
                    onClick={() => {
                      setSpotlightId(project.id)
                      onOpenProject(project.id)
                    }}
                    data-cursor="VIEW"
                    className={`group flex w-full items-center justify-between gap-4 border-b border-white/10 px-3 py-5 text-left transition-all duration-300 ${
                      isSelected ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className="font-mono-tech text-xs font-bold"
                        style={{ color: isSelected ? color : 'rgba(255,255,255,0.35)' }}
                      >
                        {project.number}
                      </span>
                      <div>
                        <h4 className="font-grotesk text-lg font-bold text-white transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                          {project.title}
                        </h4>
                        <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/45">
                          {project.category} · {project.status}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-white/30 transition-all group-hover:rotate-45 group-hover:text-white"
                    />
                  </button>
                )
              })}

              {selectedCategory === 'All' && !searchQuery.trim() && filtered.length > 10 && (
                <div className="mt-8 flex justify-start">
                  <MagneticButton
                    onClick={() => setShowAll((v) => !v)}
                    cursorLabel={showAll ? 'LESS' : 'ALL'}
                    className="rounded-full border border-white/25 px-6 py-3 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:border-[#E9FF00] hover:text-[#E9FF00]"
                  >
                    {showAll ? 'Show Compact Index' : `Reveal All ${filtered.length} Projects`}
                  </MagneticButton>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
