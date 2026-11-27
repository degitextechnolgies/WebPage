import React, { useRef, useState, useEffect, useMemo, memo } from 'react'
import { createRoot } from 'react-dom/client'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Float, Sparkles, MeshTransmissionMaterial, Environment } from '@react-three/drei'
import * as THREE from 'three'
import { ArrowUpRight, ArrowRight, ArrowDown, Play, Globe, Zap, Plus } from 'lucide-react'
import { ProjectsSection } from './ProjectsSection'
import './style.css'

// ============================================================================
// COLOR CONSTANTS
// ============================================================================
const PURPLE_MAIN = '#7925D9'
const ELECTRIC_VIOLET = '#9B50F0'
const NEON_BLUE = '#5558D4'
const CYAN_BLUE = '#38BDF8'

// ============================================================================
// 1. SWIRLING LIQUID-GLASS & CHROME 3D CENTERPIECE
// ============================================================================

interface DegitexVortexOrbProps {
  mousePos: React.MutableRefObject<{ x: number; y: number }>
  scale?: number
}

function DegitexVortexOrb({ mousePos: _mousePos, scale = 1 }: DegitexVortexOrbProps) {
  const groupRef = useRef<THREE.Group>(null)
  const outerSwirl1Ref = useRef<THREE.Mesh>(null)
  const outerSwirl2Ref = useRef<THREE.Mesh>(null)
  const ribbon1Ref = useRef<THREE.Mesh>(null)
  const ribbon2Ref = useRef<THREE.Mesh>(null)
  const pointLightRef = useRef<THREE.PointLight>(null)

  const { size } = useThree()
  const isMobile = size.width < 768

  const { glassGeo1, glassGeo2, ribbonGeo1, ribbonGeo2 } = useMemo(() => {
    const totalPts = 260

    const pts1: THREE.Vector3[] = []
    for (let i = 0; i <= totalPts; i++) {
      const t = (i / totalPts) * Math.PI * 4
      const r = 1.95 + 0.45 * Math.sin(t * 1.5)
      pts1.push(new THREE.Vector3(
        r * Math.cos(t) * Math.sin(t * 0.5),
        r * Math.sin(t) * Math.sin(t * 0.5),
        r * Math.cos(t * 0.5) + 0.3 * Math.sin(t * 2)
      ))
    }
    const g1 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts1, true), isMobile ? 110 : 200, 0.34, 32, true)

    const pts2: THREE.Vector3[] = []
    for (let i = 0; i <= totalPts; i++) {
      const t = (i / totalPts) * Math.PI * 4
      const r = 1.85 + 0.4 * Math.cos(t * 1.5)
      pts2.push(new THREE.Vector3(
        r * Math.sin(t) * Math.cos(t * 0.5),
        r * Math.cos(t) * Math.cos(t * 0.5),
        r * Math.sin(t * 0.5) - 0.3 * Math.cos(t * 2)
      ))
    }
    const g2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2, true), isMobile ? 110 : 200, 0.30, 32, true)

    const rPts1: THREE.Vector3[] = []
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2
      rPts1.push(new THREE.Vector3(2.9 * Math.cos(t), 2.4 * Math.sin(t), 0.8 * Math.sin(2 * t)))
    }
    const rg1 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts1, true), isMobile ? 60 : 100, 0.042, 16, true)

    const rPts2: THREE.Vector3[] = []
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2
      rPts2.push(new THREE.Vector3(2.7 * Math.cos(t + 1), 2.2 * Math.sin(t + 1), 0.9 * Math.sin(2 * t + 1)))
    }
    const rg2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts2, true), isMobile ? 60 : 100, 0.042, 16, true)

    return { glassGeo1: g1, glassGeo2: g2, ribbonGeo1: rg1, ribbonGeo2: rg2 }
  }, [isMobile])

  const ribbonAnim = useRef(0)

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime()

    if (groupRef.current) {
      const speed = isMobile ? 0.25 : 0.18
      groupRef.current.rotation.y += delta * speed
      groupRef.current.rotation.z += delta * speed * 0.5
    }

    ribbonAnim.current += delta * (isMobile ? 0.4 : 0.25)
    if (ribbon1Ref.current) {
      ribbon1Ref.current.rotation.z = Math.sin(ribbonAnim.current) * 0.4 + 0.3
      ribbon1Ref.current.position.y = Math.cos(ribbonAnim.current * 0.5) * 0.15
    }
    if (ribbon2Ref.current) {
      ribbon2Ref.current.rotation.z = Math.cos(ribbonAnim.current) * 0.4 - 0.3
      ribbon2Ref.current.position.y = Math.sin(ribbonAnim.current * 0.5) * 0.15
    }

    if (outerSwirl1Ref.current) {
      outerSwirl1Ref.current.rotation.y += delta * 0.18
    }
    if (outerSwirl2Ref.current) {
      outerSwirl2Ref.current.rotation.x -= delta * 0.14
    }

    if (pointLightRef.current) {
      pointLightRef.current.intensity = 2.5 + Math.sin(time * 2.2) * 0.6
    }
  })

  const s = scale

  return (
    <group ref={groupRef} scale={[s, s, s]} position={[0, 0, 0]}>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <pointLight
          ref={pointLightRef}
          position={[0, 0, 0]}
          intensity={2.5}
          distance={8}
          color={PURPLE_MAIN}
        />

        {/* Inner Chrome Torus Knot */}
        <mesh>
          <torusKnotGeometry args={[1.0, 0.32, 128, 32, 2, 3]} />
          <meshStandardMaterial
            color="#E8D5FF"
            metalness={0.98}
            roughness={0.02}
            envMapIntensity={2.8}
          />
        </mesh>

        {/* Outer Glass Swirl 1 */}
        <mesh ref={outerSwirl1Ref} geometry={glassGeo1} rotation={[0.3, 0.9, 0.1]}>
          <MeshTransmissionMaterial
            backside
            samples={isMobile ? 4 : 6}
            resolution={isMobile ? 256 : 512}
            transmission={0.94}
            roughness={0.035}
            thickness={1.1}
            ior={1.52}
            chromaticAberration={0.05}
            anisotropy={0.15}
            distortion={0.13}
            distortionScale={0.2}
            temporalDistortion={0.04}
            color="#F3E8FF"
            attenuationColor={PURPLE_MAIN}
            attenuationDistance={4.2}
            toneMapped={false}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* Outer Glass Swirl 2 */}
        <mesh ref={outerSwirl2Ref} geometry={glassGeo2} rotation={[0.5, 0.8, 0.2]}>
          <MeshTransmissionMaterial
            backside
            samples={isMobile ? 4 : 6}
            resolution={isMobile ? 256 : 512}
            transmission={0.92}
            roughness={0.04}
            thickness={0.9}
            ior={1.5}
            chromaticAberration={0.06}
            anisotropy={0.2}
            distortion={0.12}
            distortionScale={0.22}
            temporalDistortion={0.05}
            color="#F3E8FF"
            attenuationColor={PURPLE_MAIN}
            attenuationDistance={4.6}
            toneMapped={false}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Orbiting Ribbon 1 */}
        <mesh ref={ribbon1Ref} geometry={ribbonGeo1} rotation={[0.6, 0.3, 0]}>
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={ELECTRIC_VIOLET}
            emissiveIntensity={1.1}
            metalness={0.96}
            roughness={0.035}
            envMapIntensity={2.2}
          />
        </mesh>

        {/* Orbiting Ribbon 2 */}
        <mesh ref={ribbon2Ref} geometry={ribbonGeo2} rotation={[-0.7, 0.4, 0.8]}>
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={CYAN_BLUE}
            emissiveIntensity={1.1}
            metalness={0.96}
            roughness={0.035}
            envMapIntensity={2.2}
          />
        </mesh>

        <Sparkles count={isMobile ? 35 : 55} scale={7} size={2.4} speed={0.4} opacity={0.7} color={ELECTRIC_VIOLET} />
        <Sparkles count={isMobile ? 25 : 40} scale={8.5} size={2} speed={0.35} opacity={0.55} color={CYAN_BLUE} />
      </Float>
    </group>
  )
}

const DegitexVortexOrbMemo = memo(DegitexVortexOrb)

// ============================================================================
// 2. HERO 3D CANVAS
// ============================================================================

export function Hero3DCanvas() {
  const mousePos = useRef({ x: 0, y: 0 })
  const [sceneScale, setSceneScale] = useState(1.0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mousePos.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    const updateScale = () => {
      const w = window.innerWidth
      if (w < 768) setSceneScale(0.65)
      else if (w < 1024) setSceneScale(0.85)
      else if (w < 1440) setSceneScale(1.0)
      else setSceneScale(1.15)
    }
    updateScale()
    window.addEventListener('resize', updateScale, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', updateScale)
    }
  }, [])

  const dpr: [number, number] = [1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 2, 2)]

  return (
    <div className="hero-3d-scene-container">
      <div className="hero-orb-radial-glow" />
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={dpr}
        className="hero-orb-canvas"
      >
        <Environment preset="city" environmentIntensity={0.75} />
        <ambientLight intensity={0.3} color="#08051A" />
        <directionalLight position={[0, 1, 7]} intensity={1.4} color="#FFFFFF" />
        <directionalLight position={[6, 7, 5]} intensity={2.2} color={PURPLE_MAIN} />
        <directionalLight position={[-7, -5, -4]} intensity={2.0} color={NEON_BLUE} />
        <directionalLight position={[0, 6, -5]} intensity={1.6} color="#FFFFFF" />
        <pointLight position={[5, -3, 3]} intensity={1.2} color={CYAN_BLUE} />
        <DegitexVortexOrbMemo mousePos={mousePos} scale={sceneScale} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 2.4}
          rotateSpeed={0.4}
        />
      </Canvas>
    </div>
  )
}

const Hero3DCanvasMemo = memo(Hero3DCanvas)

// ============================================================================
// 3. MINI 3D PREVIEW (ABOUT SECTION)
// ============================================================================

function MiniKnotInner() {
  const knotRef = useRef<THREE.Mesh>(null)
  const { size } = useThree()
  const isMobile = size.width < 768

  useFrame((_, delta) => {
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * (isMobile ? 0.2 : 0.3)
      knotRef.current.rotation.y += delta * (isMobile ? 0.25 : 0.4)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.2, 0.42, 120, 24, 2, 3]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transmission={0.92}
          roughness={0.06}
          ior={1.54}
          thickness={1.2}
          clearcoat={1}
          clearcoatRoughness={0.03}
          attenuationColor={ELECTRIC_VIOLET}
          attenuationDistance={2}
          metalness={0.15}
          transparent
        />
      </mesh>
      <Sparkles count={isMobile ? 15 : 30} scale={4} size={2} color={ELECTRIC_VIOLET} opacity={0.6} />
    </Float>
  )
}

function MiniLiquidGlassPreview() {
  const dpr: [number, number] = [1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 2, 1.5)]

  return (
    <Canvas
      camera={{ position: [0, 0, 4.5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={dpr}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} color={PURPLE_MAIN} />
      <directionalLight position={[-4, -4, -3]} intensity={1.2} color={NEON_BLUE} />
      <MiniKnotInner />
    </Canvas>
  )
}

// ============================================================================
// 4. HEADER
// ============================================================================

function Header() {
  return (
    <header className="ref-header">
      <div className="ref-header-inner">
        <div className="ref-header-left">
          <a href="#services" className="ref-header-pill">
            <span>Service</span>
            <Plus size={13} className="pill-icon" />
          </a>
          <span className="ref-pill-dots">••</span>
          <a href="#projects" className="ref-header-pill">
            <span>Product</span>
            <span className="pill-arrow-hook">↳</span>
          </a>
        </div>

        <div className="ref-header-center">
          <a href="#home" className="ref-brand-logo">Degitex</a>
        </div>

        <div className="ref-header-right">
          <button className="ref-menu-btn" aria-label="Toggle Menu">
            <span>Menu</span>
            <div className="ref-menu-circle">
              <span className="menu-line" />
              <span className="menu-line" />
            </div>
          </button>
          <a href="#contact" className="ref-btn-contact">Contact Us</a>
        </div>
      </div>
    </header>
  )
}

// ============================================================================
// 5. HERO SECTION
// ============================================================================

function HeroSection() {
  return (
    <section id="home" className="ref-hero-section">
      <div className="ref-hero-watermark" aria-hidden="true">INTELLIGENT</div>

      <div className="ref-hero-container">
        {/* LEFT COLUMN */}
        <div className="ref-hero-left">
          <div className="ref-badge-wrapper">
            <span className="ref-badge">Next-Level Digital Engineering</span>
          </div>
          <h1 className="ref-hero-title">Engineering Digital Experiences,</h1>
          <h2 className="ref-hero-subtitle">We Build Powerful Digital Products.</h2>
        </div>

        {/* CENTER COLUMN — 3D Orb */}
        <div className="ref-hero-center">
          <Hero3DCanvasMemo />
        </div>

        {/* RIGHT COLUMN */}
        <div className="ref-hero-right">
          <div className="ref-micro-cards-group">
            <div className="ref-micro-card">
              <span>Future-Ready Solutions</span>
              <ArrowUpRight size={14} className="micro-arrow" />
            </div>
            <div className="ref-micro-card">
              <span>24/7 Dedicated Support</span>
              <ArrowRight size={14} className="micro-arrow" />
            </div>
          </div>

          <p className="ref-hero-desc">
            We engineer bespoke web, mobile, and intelligent AI systems that automate tasks, accelerate delivery, and scale your business.
          </p>

          <div className="ref-hero-cta-row">
            <a href="#contact" className="ref-btn-get-started">Get Started</a>
            <a href="#projects" className="ref-btn-play-circle" aria-label="Watch Showreel">
              <Play size={13} fill="#FFFFFF" color="#FFFFFF" className="play-triangle" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 6. RIGHT FLOATING PANELS
// ============================================================================

function RightFloatingPanels() {
  const serviceItems = [
    { text: 'Custom Architecture, Enterprise Solutions.' },
    { text: 'Intelligent Systems. Bespoke tools that fit your needs, integrate with systems.' },
    { text: 'Automated Operations. Accelerate operations, reduce overhead & elevate productivity.' },
  ]

  return (
    <div className="ref-floating-right-rail">
      <div className="ref-floating-cards-stack">
        {serviceItems.map((item, idx) => (
          <div key={idx} className="ref-floating-card">
            <p className="ref-floating-card-text">{item.text}</p>
            <button className="ref-floating-globe-btn" aria-label="Explore Service">
              <Globe size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="ref-floating-thumb-card">
        <MiniLiquidGlassPreview />
      </div>

      <div className="ref-testimonial-card">
        <div className="ref-testimonial-avatar-box">
          <div className="ref-testimonial-liquid-art" />
        </div>
        <div className="ref-testimonial-info">
          <span className="ref-testimonial-name">Anna K.</span>
          <span className="ref-testimonial-role">Business Strategist</span>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// 7. STATS STRIP
// ============================================================================

function StatsStrip() {
  return (
    <div className="ref-stats-strip-container">
      <div className="ref-stats-strip">
        <div className="ref-stats-group">
          <div className="ref-stat-block">
            <div className="ref-stat-val">125k+</div>
            <div className="ref-stat-lbl">Happy Client</div>
          </div>
          <a href="#contact" className="ref-btn-join-now">Join Now</a>
          <div className="ref-stat-block">
            <div className="ref-stat-val">95%</div>
            <div className="ref-stat-lbl">Growth</div>
          </div>
          <div className="ref-stat-block">
            <div className="ref-stat-val">25</div>
            <div className="ref-stat-lbl">Years</div>
          </div>
        </div>

        <div className="ref-stats-divider" />

        <div className="ref-trusted-group">
          <span className="ref-trusted-label">Trusted by.</span>
          <div className="ref-trusted-logos">
            <span className="ref-logo-item">Niscala.io</span>
            <span className="ref-logo-item font-serif tracking-wider">SAMTIV</span>
            <span className="ref-logo-item">✻ IEA.</span>
            <span className="ref-logo-item font-mono font-bold">|| BOKING</span>
            <span className="ref-logo-item">VERTEX</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// 8. ABOUT SECTION
// ============================================================================

function AboutSection() {
  return (
    <section id="about" className="ref-about-section">
      <div className="ref-about-container">
        <div className="ref-about-left">
          <div className="ref-about-visual-box">
            <MiniLiquidGlassPreview />
            <div className="ref-about-overlay-card">
              <p className="ref-about-overlay-text">
                Leverage our engineering tools to automate repetitive tasks, reduce costs, and improve your bottom line seamlessly.
              </p>
              <a href="#services" className="ref-about-service-link">
                <span>Service</span>
                <div className="ref-circle-arrow-down">
                  <ArrowDown size={13} />
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="ref-about-right">
          <span className="ref-about-purple-tag">ABOUT US</span>
          <h2 className="ref-about-heading">
            Boost Efficiency, Maximize Profits with Smart Digital Solutions.
          </h2>
          <p className="ref-about-desc">
            Degitex brings together precision engineering, creative design, and advanced machine intelligence to architect modern digital solutions that elevate productivity and drive exponential growth.
          </p>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 9. SERVICES SECTION
// ============================================================================

function ServicesSection() {
  const services = [
    { id: '01', title: 'Custom Software Development', desc: 'Cloud-native distributed systems, microservices, and high-concurrency platforms.' },
    { id: '02', title: 'AI & Intelligent Automation', desc: 'Predictive ML pipelines, vector knowledge retrieval, and autonomous agents.' },
    { id: '03', title: 'Web & Mobile Applications', desc: 'Ultra-responsive digital products engineered with modern TypeScript frameworks.' },
    { id: '04', title: 'Product Design & 3D WebGL', desc: 'Scalable design systems, ergonomic UI patterns, and spatial interactive experiences.' },
    { id: '05', title: 'Cloud Architecture & Scaling', desc: 'Resilient cloud infrastructure, automated CI/CD pipelines, and 24/7 reliability.' },
  ]

  return (
    <section id="services" className="ref-services-section">
      <div className="ref-services-container">
        <div className="ref-services-header">
          <span className="ref-service-section-title">OUR SERVICE</span>
        </div>
        <div className="ref-services-list">
          {services.map((srv) => (
            <div key={srv.id} className="ref-service-row">
              <div className="ref-srv-left">
                <span className="ref-srv-num">{srv.id}</span>
                <h3 className="ref-srv-title">{srv.title}</h3>
              </div>
              <p className="ref-srv-desc">{srv.desc}</p>
              <div className="ref-srv-action">
                <button className="ref-srv-circle-btn" aria-label="Explore service">
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// 10. CONTACT & FOOTER
// ============================================================================

function ContactAndFooter() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <footer id="contact" className="ref-footer-section">
      <div className="ref-footer-container">
        <div className="ref-contact-box">
          <span className="ref-about-purple-tag">CONTACT US</span>
          <h2 className="ref-contact-heading">Have an Idea? Let's Build It.</h2>

          {submitted ? (
            <div className="ref-contact-success">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>Message Sent!</h3>
              <p style={{ fontSize: '0.875rem', color: '#C9A5FF' }}>
                Thank you for reaching out. A senior engineer from Degitex will respond within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="ref-contact-form">
              <div className="ref-form-row">
                <input type="text" placeholder="Full Name" required className="ref-input" />
                <input type="email" placeholder="Email Address" required className="ref-input" />
              </div>
              <div className="ref-form-row">
                <input type="text" placeholder="Company Name" className="ref-input" />
                <select defaultValue="" required className="ref-input ref-select">
                  <option value="" disabled>Select Project Scope</option>
                  <option value="software">Custom Software & Web</option>
                  <option value="ai">AI & Automation</option>
                  <option value="mobile">Mobile App Development</option>
                  <option value="design">Product Design & 3D</option>
                </select>
              </div>
              <textarea placeholder="Tell us about your project..." rows={3} required className="ref-input ref-textarea" />
              <button type="submit" className="ref-btn-submit">
                <span>Send Message</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>

        <div className="ref-footer-bottom-grid">
          <div className="ref-meta-brand">
            <span className="ref-footer-logo">Degitex</span>
            <p className="ref-meta-text">Digital Engineering Studio</p>
          </div>

          <div className="ref-meta-col">
            <span className="ref-meta-title">Contact Us</span>
            <a href="tel:+19998887766" className="ref-meta-link">+1 (999) 888-77-66</a>
            <a href="mailto:hello@degitex.com" className="ref-meta-link">hello@degitex.com</a>
          </div>

          <div className="ref-meta-col">
            <span className="ref-meta-title">Location</span>
            <p className="ref-meta-text">483920, Technology Hub</p>
            <p className="ref-meta-text">Level 4, Innovation Building</p>
          </div>

          <div className="ref-meta-col ref-meta-lang-col">
            <div className="ref-meta-icons-row">
              <button className="ref-meta-icon-btn" aria-label="Global Network"><Globe size={16} /></button>
              <button className="ref-meta-icon-btn" aria-label="Instant Engine"><Zap size={16} /></button>
            </div>
            <div className="ref-languages-row">
              <span className="ref-meta-title">Languages</span>
              <div className="ref-lang-list">
                <span className="ref-lang-active">En</span>
                <span>Es</span>
                <span>Fr</span>
                <span>De</span>
                <span>Ru</span>
              </div>
            </div>
          </div>
        </div>

        <div className="ref-copyright-bar">
          <p>© {new Date().getFullYear()} Degitex. All rights reserved. Engineering Digital Experiences.</p>
        </div>
      </div>
    </footer>
  )
}

// ============================================================================
// MAIN APP ROOT
// ============================================================================

export function App() {
  return (
    <div className="ref-app-wrapper">
      <div className="ref-ambient-bg" />
      <Header />
      <main className="ref-main-content">
        <div className="ref-hero-and-rails-wrapper">
          <HeroSection />
          <RightFloatingPanels />
        </div>
        <StatsStrip />
        <AboutSection />
        <ProjectsSection />
        <ServicesSection />
        <ContactAndFooter />
      </main>
    </div>
  )
}

// Mount
const rootElement = document.getElementById('app')
if (rootElement) {
  createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}
