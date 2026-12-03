import React, { useRef, useState, useEffect, useMemo, memo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Float, Sparkles, MeshTransmissionMaterial, Environment } from '@react-three/drei'
import * as THREE from 'three'

const PURPLE_MAIN = '#7925D9'
const ELECTRIC_VIOLET = '#9B50F0'
const NEON_BLUE = '#5558D4'
const CYAN_BLUE = '#38BDF8'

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
  )
}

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

export function MiniLiquidGlassPreview() {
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
