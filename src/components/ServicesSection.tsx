import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import * as THREE from 'three'
import { type DeviceTier } from '../utils/webgl'

interface ServiceItem {
  num: string
  title: string
  color: string
  shape: 'icosahedron' | 'torusKnot' | 'octahedron' | 'torus' | 'dodecahedron' | 'cone'
  tagline: string
  description: string
  capabilities: string[]
}

const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'Software Development',
    color: '#38BDF8',
    shape: 'icosahedron',
    tagline: 'Resilient architectures engineered for scale.',
    description:
      'Custom full-stack platforms, distributed APIs, desktop utilities, and mission-critical software systems built with clean, maintainable engineering.',
    capabilities: ['Full-Stack Platforms', 'Distributed APIs', 'Desktop & System Tools', 'Cloud Databases'],
  },
  {
    num: '02',
    title: 'Web Development',
    color: '#3B82F6',
    shape: 'torusKnot',
    tagline: 'Awwwards-grade WebGL & kinetic interfaces.',
    description:
      'Interactive web worlds combining Three.js, custom GLSL shaders, GSAP choreography, and sub-second edge delivery.',
    capabilities: ['3D WebGL & Shaders', 'Interactive Storytelling', 'Motion Choreography', 'Edge Performance'],
  },
  {
    num: '03',
    title: 'Artificial Intelligence',
    color: '#F8FAFC',
    shape: 'octahedron',
    tagline: 'Vision, LLMs & autonomous edge intelligence.',
    description:
      'Production computer vision pipelines, RAG document assistants, and real-time inference deployed on cloud GPUs or edge hardware like Jetson.',
    capabilities: ['Computer Vision / YOLO', 'RAG & LLM Agents', 'Edge AI Inference', 'NLP Pipelines'],
  },
  {
    num: '04',
    title: 'Mobile Applications',
    color: '#60A5FA',
    shape: 'torus',
    tagline: 'Fluid native & cross-platform products.',
    description:
      'Tactile mobile apps and cross-device bridges engineered for zero-latency responsiveness, real-time sync, and bold visual identity.',
    capabilities: ['iOS & Android', 'Cross-Device Bridges', 'Real-Time Sync', 'Gesture-First UX'],
  },
  {
    num: '05',
    title: 'UI/UX & Digital Design',
    color: '#94A3B8',
    shape: 'dodecahedron',
    tagline: 'Editorial systems & experimental interaction design.',
    description:
      'High-impact design systems, kinetic typography, interactive prototypes, and unmistakable digital brand identities.',
    capabilities: ['Design Systems', 'Editorial Typography', 'Interactive Prototypes', 'Motion Direction'],
  },
  {
    num: '06',
    title: 'Creative Technology',
    color: '#CBD5E1',
    shape: 'cone',
    tagline: 'Where hardware, code, and digital art collide.',
    description:
      'Experimental installations, IoT wearables, robotics prototypes, and interactive physical-digital systems.',
    capabilities: ['IoT & Custom PCBs', 'Interactive Installations', 'Robotics & CNC', 'Procedural Graphics'],
  },
]

function ServiceMesh({
  shape,
  color,
  reducedMotion,
}: {
  shape: ServiceItem['shape']
  color: string
  reducedMotion: boolean
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (reducedMotion) return
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.55
      meshRef.current.rotation.x += delta * 0.25
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.3
      wireRef.current.rotation.z += delta * 0.2
    }
  })

  const renderGeo = () => {
    switch (shape) {
      case 'torusKnot':
        return <torusKnotGeometry args={[1.05, 0.34, 128, 24]} />
      case 'octahedron':
        return <octahedronGeometry args={[1.45, 0]} />
      case 'torus':
        return <torusGeometry args={[1.2, 0.42, 24, 64]} />
      case 'dodecahedron':
        return <dodecahedronGeometry args={[1.38, 0]} />
      case 'cone':
        return <coneGeometry args={[1.25, 2.1, 6]} />
      case 'icosahedron':
      default:
        return <icosahedronGeometry args={[1.4, 1]} />
    }
  }

  return (
    <Float speed={reducedMotion ? 0 : 2} rotationIntensity={0.4} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        {renderGeo()}
        <meshStandardMaterial
          color={color}
          metalness={0.85}
          roughness={0.18}
          emissive={color}
          emissiveIntensity={0.22}
        />
      </mesh>
      <mesh ref={wireRef} scale={1.24}>
        {renderGeo()}
        <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.18} />
      </mesh>
    </Float>
  )
}

interface ServicesSectionProps {
  tier: DeviceTier
  reducedMotion: boolean
  webglSupported: boolean
  onAccentShift: (color: string) => void
  onSelectCategory?: (title: string) => void
}

export function ServicesSection({
  tier,
  reducedMotion,
  webglSupported,
  onAccentShift,
  onSelectCategory,
}: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = SERVICES[activeIndex]

  const handleActivate = (idx: number) => {
    setActiveIndex(idx)
    onAccentShift(SERVICES[idx].color)
  }

  return (
    <section
      id="services"
      className="relative z-10 overflow-hidden px-5 py-24 sm:px-10 sm:py-32"
    >
      {/* Dynamic Background Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 75% 45%, ${active.color}22 0%, transparent 55%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[#38BDF8]">
              03 // BREAK THE GRID
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F8FAFC] sm:text-6xl">
              CAPABILITIES
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/65 sm:text-base">
            Hover or tap any discipline to morph the 3D artifact and shift the studio frequency.
          </p>
        </div>

        {/* Asymmetrical Split: Left Interactive Typography List, Right 3D Artifact + Details */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={service.num}
                  type="button"
                  onMouseEnter={() => handleActivate(idx)}
                  onClick={() => handleActivate(idx)}
                  data-cursor="MORPH"
                  className="group flex w-full items-center justify-between border-b border-white/10 py-5 text-left transition-all duration-300 sm:py-6"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className="font-mono-tech text-xs font-bold tracking-widest transition-colors"
                      style={{ color: isActive ? service.color : 'rgba(255,255,255,0.35)' }}
                    >
                      {service.num}
                    </span>
                    <span
                      className={`font-display text-2xl font-extrabold tracking-tight transition-all duration-300 sm:text-4xl ${
                        isActive
                          ? 'translate-x-2 text-white'
                          : 'text-white/45 group-hover:translate-x-1 group-hover:text-white/80'
                      }`}
                      style={isActive ? { textShadow: `0 0 28px ${service.color}55` } : undefined}
                    >
                      {service.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={22}
                    className={`shrink-0 transition-all duration-300 ${
                      isActive ? 'rotate-45 opacity-100' : 'opacity-25 group-hover:opacity-75'
                    }`}
                    style={{ color: isActive ? service.color : '#FFFFFF' }}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Live 3D Stage & Detail Panel */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-[#0B0D13]/90 p-6 backdrop-blur-xl sm:p-8">
              {/* 3D Viewport */}
              <div className="relative h-64 w-full sm:h-72">
                {webglSupported && tier !== 'mobile' ? (
                  <Suspense fallback={null}>
                    <Canvas camera={{ position: [0, 0, 4.4], fov: 45 }} dpr={[1, 1.5]}>
                      <ambientLight intensity={0.45} />
                      <pointLight position={[4, 4, 4]} intensity={55} color={active.color} />
                      <pointLight position={[-4, -3, 2]} intensity={25} color="#FFFFFF" />
                      <ServiceMesh
                        shape={active.shape}
                        color={active.color}
                        reducedMotion={reducedMotion}
                      />
                    </Canvas>
                  </Suspense>
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <div
                      className="h-36 w-36 rounded-full blur-[1px] transition-all duration-500"
                      style={{
                        background: `radial-gradient(circle at 35% 35%, #FFFFFF, ${active.color} 60%, #090909 100%)`,
                        boxShadow: `0 0 60px ${active.color}66`,
                      }}
                    />
                  </div>
                )}
                <div
                  className="pointer-events-none absolute right-2 top-2 rounded-full border border-white/15 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: active.color }}
                >
                  NODE // {active.num}
                </div>
              </div>

              {/* Active Service Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-2"
                >
                  <p
                    className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: active.color }}
                  >
                    {active.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    {active.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[11px] text-white/85"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  {onSelectCategory && (
                    <button
                      type="button"
                      onClick={() => onSelectCategory(active.title)}
                      className="mt-6 inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.2em] transition hover:opacity-80"
                      style={{ color: active.color }}
                    >
                      Inquire about {active.title} <ArrowUpRight size={14} />
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
