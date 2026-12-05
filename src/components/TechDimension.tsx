import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { type DeviceTier } from '../utils/webgl'

interface TechNode {
  id: string
  label: string
  color: string
  pos: [number, number, number]
  summary: string
  stack: string[]
}

const TECH_NODES: TechNode[] = [
  {
    id: 'ai',
    label: 'AI',
    color: '#38BDF8',
    pos: [0, 1.65, 0.4],
    summary: 'Deep learning vision, edge inference on Jetson, and grounded RAG LLM pipelines.',
    stack: ['PyTorch', 'YOLO11', 'DenseNet121', 'RAG / LLMs', 'OpenCV'],
  },
  {
    id: 'cloud',
    label: 'Cloud',
    color: '#3B82F6',
    pos: [1.85, 0.7, -0.5],
    summary: 'Edge-first deployments, distributed caching, encrypted storage, and real-time sync.',
    stack: ['Cloudflare', 'Supabase', 'Redis', 'Firebase', 'Docker'],
  },
  {
    id: 'web',
    label: 'Web technologies',
    color: '#F8FAFC',
    pos: [1.45, -1.25, 0.7],
    summary: 'High-FPS WebGL applications, custom GLSL shaders, and experimental React interfaces.',
    stack: ['React', 'Three.js', 'GLSL', 'GSAP', 'TypeScript'],
  },
  {
    id: 'software',
    label: 'Software',
    color: '#60A5FA',
    pos: [-1.45, -1.25, 0.7],
    summary: 'Robust backend services, desktop mirroring utilities, and scalable REST architectures.',
    stack: ['Spring Boot', 'Java', 'Node.js', 'MySQL', 'Windows / Linux'],
  },
  {
    id: 'automation',
    label: 'Automation',
    color: '#94A3B8',
    pos: [-1.85, 0.7, -0.5],
    summary: 'Natural-language workflow orchestration, IoT telemetry loops, and CNC motion control.',
    stack: ['ESP32-S3', 'Raspberry Pi 5', 'LoRa', 'G-Code', 'AI Agents'],
  },
  {
    id: 'mobile',
    label: 'Mobile development',
    color: '#CBD5E1',
    pos: [0, -0.1, 0],
    summary: 'Cross-platform mobile apps, wireless device bridges, and real-time companion experiences.',
    stack: ['Android', 'iOS', 'React Native', 'WebSockets', 'BLE / Wi-Fi'],
  },
]

function ConstellationScene({
  activeId,
  onSelect,
  reducedMotion,
}: {
  activeId: string
  onSelect: (id: string) => void
  reducedMotion: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)

  const connections = useMemo(() => {
    const lines: Array<{ pts: [[number, number, number], [number, number, number]]; color: string }> = []
    const center = TECH_NODES[5]
    for (let i = 0; i < 5; i++) {
      const n = TECH_NODES[i]
      const next = TECH_NODES[(i + 1) % 5]
      lines.push({ pts: [n.pos, center.pos], color: n.color })
      lines.push({ pts: [n.pos, next.pos], color: '#FFFFFF' })
    }
    return lines
  }, [])

  useFrame((_, delta) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += delta * 0.14
    }
  })

  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 5, 5]} intensity={42} color="#38BDF8" />
      <pointLight position={[-5, -4, 3]} intensity={35} color="#2563EB" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />

      <group ref={groupRef}>
        {connections.map((c, idx) => (
          <Line
            key={idx}
            points={c.pts}
            color={c.color}
            transparent
            opacity={0.32}
            lineWidth={1.2}
          />
        ))}

        {TECH_NODES.map((node) => {
          const isActive = node.id === activeId
          return (
            <Float
              key={node.id}
              speed={reducedMotion ? 0 : 2}
              floatIntensity={reducedMotion ? 0 : 0.25}
            >
              <mesh
                position={node.pos}
                scale={isActive ? 1.4 : 1}
                onClick={(e) => {
                  e.stopPropagation()
                  onSelect(node.id)
                }}
                onPointerOver={(e) => {
                  e.stopPropagation()
                  onSelect(node.id)
                }}
              >
                <icosahedronGeometry args={[0.32, 1]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={isActive ? 1.1 : 0.35}
                  metalness={0.75}
                  roughness={0.2}
                />
              </mesh>
            </Float>
          )
        })}
      </group>
    </>
  )
}

interface TechDimensionProps {
  tier: DeviceTier
  reducedMotion: boolean
  webglSupported: boolean
  onAccentShift: (color: string) => void
}

export function TechDimension({
  tier,
  reducedMotion,
  webglSupported,
  onAccentShift,
}: TechDimensionProps) {
  const [activeId, setActiveId] = useState<string>('ai')
  const active = TECH_NODES.find((n) => n.id === activeId) ?? TECH_NODES[0]

  const selectNode = (id: string) => {
    setActiveId(id)
    const found = TECH_NODES.find((n) => n.id === id)
    if (found) onAccentShift(found.color)
  }

  return (
    <section
      id="tech-dimension"
      className="relative z-10 overflow-hidden border-t border-white/10 px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[#38BDF8]">
              05 // INTERACTIVE DIMENSION
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F8FAFC] sm:text-6xl">
              TECHNOLOGY{' '}
              <span className="bg-gradient-to-r from-[#F8FAFC] via-[#38BDF8] to-[#2563EB] bg-clip-text text-transparent">
                MATRIX
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/65 sm:text-base">
            Drag to orbit the 3D neural constellation or select any node to inspect the stack.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive 3D Constellation */}
          <div
            data-cursor="ORBIT"
            className="relative h-[340px] overflow-hidden rounded-3xl border border-slate-700/75 bg-[#0B0D13]/90 backdrop-blur-xl sm:h-[440px] lg:col-span-7"
          >
            {webglSupported && tier !== 'mobile' ? (
              <Suspense fallback={null}>
                <Canvas camera={{ position: [0, 0, 5.4], fov: 46 }} dpr={[1, 1.5]}>
                  <ConstellationScene
                    activeId={activeId}
                    onSelect={selectNode}
                    reducedMotion={reducedMotion}
                  />
                </Canvas>
              </Suspense>
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <div
                  className="mb-4 h-28 w-28 rounded-full border-2 border-dashed p-3"
                  style={{ borderColor: active.color }}
                >
                  <div
                    className="h-full w-full rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${active.color}, transparent 75%)`,
                    }}
                  />
                </div>
                <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white/60">
                  Select a node below to inspect dimension
                </p>
              </div>
            )}

            <div className="pointer-events-none absolute bottom-4 left-5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/50">
              ACTIVE NODE // <span style={{ color: active.color }}>{active.label}</span>
            </div>
          </div>

          {/* Node Selector + Telemetry Readout */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="grid grid-cols-2 gap-2.5">
              {TECH_NODES.map((node) => {
                const isSelected = node.id === activeId
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => selectNode(node.id)}
                    onMouseEnter={() => selectNode(node.id)}
                    className={`rounded-2xl border px-4 py-3 text-left transition ${
                      isSelected
                        ? 'border-white/50 bg-white/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/30'
                    }`}
                  >
                    <span
                      className="mb-1.5 block h-2 w-2 rounded-full"
                      style={{ backgroundColor: node.color }}
                    />
                    <span className="font-grotesk text-sm font-bold text-white">
                      {node.label}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="rounded-3xl border border-white/15 bg-[#090909]/85 p-6 backdrop-blur-xl">
              <span
                className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em]"
                style={{ color: active.color }}
              >
                DIMENSION // {active.label}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                {active.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono-tech text-[11px] text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
