import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Preloader } from './components/Preloader'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { PROJECTS } from './projectsData'
import { detectWebGLSupport, useDeviceTier, useReducedMotion } from './utils/webgl'
import './style.css'

const UniverseCanvas = lazy(() =>
  import('./components/UniverseCanvas').then((m) => ({ default: m.UniverseCanvas }))
)
const ManifestoStream = lazy(() =>
  import('./components/ManifestoStream').then((m) => ({ default: m.ManifestoStream }))
)
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
)
const ProjectsGallery = lazy(() =>
  import('./components/ProjectsGallery').then((m) => ({ default: m.ProjectsGallery }))
)
const TechDimension = lazy(() =>
  import('./components/TechDimension').then((m) => ({ default: m.TechDimension }))
)
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
)
const ProjectDetailPage = lazy(() =>
  import('./components/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
)

gsap.registerPlugin(ScrollTrigger)

const SECTION_IDS = ['hero', 'about', 'services', 'projects', 'tech-dimension', 'contact']

function getProjectIdFromHash(): string | null {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(/^#\/project\/([a-zA-Z0-9_-]+)$/)
  return match ? match[1] : null
}

function App() {
  const [introDone, setIntroDone] = useState(false)
  const [preselectedCategory, setPreselectedCategory] = useState<string | undefined>(undefined)
  const [activeSection, setActiveSection] = useState('hero')
  const [scrollPercent, setScrollPercent] = useState(0)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    getProjectIdFromHash()
  )

  const tier = useDeviceTier()
  const reducedMotion = useReducedMotion()
  const webglSupported = useMemo(() => detectWebGLSupport(), [])

  const mouseRef = useRef({ x: 0, y: 0 })
  const scrollProgressRef = useRef(0)
  const accentColorRef = useRef('#38BDF8')
  const lenisRef = useRef<Lenis | null>(null)

  const handleAccentShift = useCallback((color: string) => {
    accentColorRef.current = color
  }, [])

  // Sync hash routing for individual Project Detail pages
  useEffect(() => {
    const onHashChange = () => {
      setActiveProjectId(getProjectIdFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openProjectPage = useCallback((id: string) => {
    window.location.hash = `#/project/${id}`
    setActiveProjectId(id)
  }, [])

  const closeProjectPage = useCallback(() => {
    if (window.location.hash.startsWith('#/project/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search)
    }
    setActiveProjectId(null)
  }, [])

  // Smooth Lenis Scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    if (reducedMotion || activeProjectId) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', (e: { progress: number }) => {
      scrollProgressRef.current = e.progress
      setScrollPercent(Math.round(e.progress * 100))
      ScrollTrigger.update()
    })

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion, activeProjectId])

  // Track active section with IntersectionObserver
  useEffect(() => {
    if (activeProjectId) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px' }
    )
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [activeProjectId])

  // Track pointer in normalized [-1, 1] coordinates without re-rendering
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  // Fallback scroll progress listener if reducedMotion is enabled
  useEffect(() => {
    if (!reducedMotion) return
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? window.scrollY / max : 0
      scrollProgressRef.current = pct
      setScrollPercent(Math.round(pct * 100))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [reducedMotion])

  const scrollToSection = useCallback(
    (id: string) => {
      if (activeProjectId) {
        closeProjectPage()
        window.setTimeout(() => {
          const el = document.getElementById(id)
          el?.scrollIntoView({ behavior: 'smooth' })
        }, 80)
        return
      }
      const el = document.getElementById(id)
      if (!el) return
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -20 })
      } else {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [activeProjectId, closeProjectPage]
  )

  const handleSelectServiceCategory = useCallback(
    (title: string) => {
      setPreselectedCategory(title)
      scrollToSection('contact')
    },
    [scrollToSection]
  )

  const activeProject = useMemo(() => {
    if (!activeProjectId) return null
    return PROJECTS.find((p) => p.id === activeProjectId) ?? null
  }, [activeProjectId])

  return (
    <div className="relative min-h-screen bg-[#07080C] text-[#F8FAFC]">
      {!introDone && !activeProject && (
        <Preloader onComplete={() => setIntroDone(true)} reducedMotion={reducedMotion} />
      )}

      <CustomCursor reducedMotion={reducedMotion} />
      <div className="noise-overlay" aria-hidden="true" />

      {/* Persistent Reactive 3D Digital Chaos Universe */}
      <Suspense fallback={null}>
        <UniverseCanvas
          mouseRef={mouseRef}
          scrollProgressRef={scrollProgressRef}
          accentColorRef={accentColorRef}
          tier={tier}
          reducedMotion={reducedMotion}
          webglSupported={webglSupported}
        />
      </Suspense>

      <Navbar
        onNavigate={scrollToSection}
        activeSection={activeSection}
        scrollPercent={scrollPercent}
      />

      {activeProject ? (
        <Suspense fallback={null}>
          <ProjectDetailPage
            project={activeProject}
            onBack={closeProjectPage}
            onSelectProject={openProjectPage}
            onInquire={handleSelectServiceCategory}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      ) : (
        <main className="relative z-10">
          <HeroSection
            onNavigate={scrollToSection}
            onAccentShift={handleAccentShift}
            reducedMotion={reducedMotion}
          />

          <AboutSection
            onNavigate={scrollToSection}
            onAccentShift={handleAccentShift}
            reducedMotion={reducedMotion}
          />

          <Suspense fallback={null}>
            <ManifestoStream
              tier={tier}
              reducedMotion={reducedMotion}
              onAccentShift={handleAccentShift}
            />

            <ServicesSection
              tier={tier}
              reducedMotion={reducedMotion}
              webglSupported={webglSupported}
              onAccentShift={handleAccentShift}
              onSelectCategory={handleSelectServiceCategory}
            />

            <ProjectsGallery
              onAccentShift={handleAccentShift}
              onOpenProject={openProjectPage}
              reducedMotion={reducedMotion}
            />

            <TechDimension
              tier={tier}
              reducedMotion={reducedMotion}
              webglSupported={webglSupported}
              onAccentShift={handleAccentShift}
            />

            <ContactSection
              preselectedCategory={preselectedCategory}
              onAccentShift={handleAccentShift}
            />
          </Suspense>
        </main>
      )}
    </div>
  )
}

const rootEl = document.getElementById('app')
if (rootEl) {
  createRoot(rootEl).render(<App />)
}
