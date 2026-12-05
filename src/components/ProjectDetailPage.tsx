import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../projectsData'
import { MagneticButton } from './MagneticButton'

const CATEGORY_COLORS: Record<ProjectCategory, string> = {
  'AI & Vision': '#38BDF8',
  'Software & Web': '#3B82F6',
  'IoT & Hardware': '#94A3B8',
  Robotics: '#F8FAFC',
  'Demo & Web': '#60A5FA',
  Experimental: '#CBD5E1',
}

interface ProjectDetailPageProps {
  project: ProjectItem
  onBack: () => void
  onSelectProject: (id: string) => void
  onInquire: (categoryTitle: string) => void
  reducedMotion: boolean
}

export function ProjectDetailPage({
  project,
  onBack,
  onSelectProject,
  onInquire,
  reducedMotion,
}: ProjectDetailPageProps) {
  const color = CATEGORY_COLORS[project.category]
  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id)
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack()
      if (e.key === 'ArrowRight') onSelectProject(nextProject.id)
      if (e.key === 'ArrowLeft') onSelectProject(prevProject.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project.id, onBack, onSelectProject, nextProject.id, prevProject.id])

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-20 min-h-screen bg-[#090909]/95 px-5 pb-20 pt-28 text-[#F8F7F2] backdrop-blur-2xl sm:px-10 sm:pt-32"
    >
      {/* Dynamic Category Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 top-0 h-[55vh] w-[55vw] rounded-full opacity-20 blur-[140px]"
        style={{ backgroundColor: color }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Top Bar */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
          <button
            type="button"
            onClick={onBack}
            data-cursor="BACK"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#F8F7F2] transition hover:border-[#E8FF00] hover:text-[#E8FF00]"
          >
            <ArrowLeft size={14} /> Back to Projects
          </button>

          <div className="flex items-center gap-3 font-mono-tech text-xs">
            <span style={{ color }}>
              #{project.number} // {project.category}
            </span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-widest text-white/80">
              {project.status}
            </span>
          </div>
        </div>

        {/* Oversized Editorial Title */}
        <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#F8F7F2] sm:text-6xl lg:text-7xl">
          {project.title}
        </h1>

        {project.highlight && (
          <p
            className="mt-5 font-mono-tech text-xs font-bold uppercase tracking-[0.22em] sm:text-sm"
            style={{ color }}
          >
            {project.highlight}
          </p>
        )}

        {/* Asymmetrical Editorial Breakdown */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/15 pt-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/45">
              OVERVIEW &amp; ARCHITECTURE
            </span>
            <p className="font-sora text-xl font-medium leading-relaxed text-[#F8F7F2] sm:text-2xl">
              {project.summary}
            </p>
            <p className="text-base leading-relaxed text-white/75 sm:text-lg">
              {project.details}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/15 bg-white/[0.03] p-7 lg:col-span-5">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/45">
                TECHNOLOGY STACK
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-[#090909] px-4 py-1.5 font-mono-tech text-xs text-[#F8F7F2]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="mb-4 text-sm text-white/65">
                Interested in building a similar system or custom architecture?
              </p>
              <MagneticButton
                onClick={() => onInquire(project.category)}
                cursorLabel="BUILD"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#090909] transition hover:opacity-90"
                style={{ backgroundColor: color }}
              >
                Start Similar Project <ArrowUpRight size={15} />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Next / Previous Project Navigation */}
        <div className="mt-20 grid grid-cols-1 gap-4 border-t border-white/15 pt-10 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            data-cursor="PREV"
            className="group flex flex-col items-start rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-left transition hover:border-white/35"
          >
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45">
              <ArrowLeft size={13} /> Previous Project
            </span>
            <span className="mt-2 font-grotesk text-xl font-bold text-[#F8F7F2] transition group-hover:text-[#E8FF00]">
              {prevProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            data-cursor="NEXT"
            className="group flex flex-col items-end rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-right transition hover:border-white/35"
          >
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45">
              Next Project <ArrowRight size={13} />
            </span>
            <span className="mt-2 font-grotesk text-xl font-bold text-[#F8F7F2] transition group-hover:text-[#00D9FF]">
              {nextProject.title}
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
