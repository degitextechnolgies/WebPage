import React, { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import {
  chaosFieldFragmentShader,
  chaosFieldVertexShader,
  liquidChromeFragmentShader,
  liquidChromeVertexShader,
} from '../shaders/liquidShader'
import { type DeviceTier } from '../utils/webgl'

export interface UniverseProps {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>
  scrollProgressRef: React.MutableRefObject<number>
  accentColorRef: React.MutableRefObject<string>
  tier: DeviceTier
  reducedMotion: boolean
  webglSupported: boolean
}

function InstancedChaosShards({
  count,
  reducedMotion,
}: {
  count: number
  reducedMotion: boolean
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const seeds = useMemo(() => {
    const arr: Array<{
      pos: [number, number, number]
      rot: [number, number, number]
      scale: number
      speed: number
      phase: number
    }> = []
    for (let i = 0; i < count; i++) {
      const r = 4.2 + Math.random() * 8.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr.push({
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          (Math.random() - 0.5) * 10,
          r * Math.cos(phi) - 2,
        ],
        rot: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
        scale: 0.04 + Math.random() * 0.11,
        speed: 0.2 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      })
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = reducedMotion ? 0 : state.clock.getElapsedTime()
    for (let i = 0; i < count; i++) {
      const s = seeds[i]
      dummy.position.set(
        s.pos[0] + Math.sin(t * s.speed + s.phase) * 0.35,
        s.pos[1] + Math.cos(t * s.speed * 0.8 + s.phase) * 0.4,
        s.pos[2]
      )
      dummy.rotation.set(
        s.rot[0] + t * s.speed * 0.4,
        s.rot[1] + t * s.speed * 0.3,
        0
      )
      dummy.scale.setScalar(s.scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#CBD5E1"
        metalness={0.92}
        roughness={0.16}
        emissive="#1D4ED8"
        emissiveIntensity={0.3}
      />
    </instancedMesh>
  )
}

function ChaosCoreScene({
  mouseRef,
  scrollProgressRef,
  accentColorRef,
  tier,
  reducedMotion,
}: Omit<UniverseProps, 'webglSupported'>) {
  const { camera } = useThree()
  const rootRef = useRef<THREE.Group>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const ribbon1Ref = useRef<THREE.Mesh>(null)
  const ribbon2Ref = useRef<THREE.Mesh>(null)
  const glassTorusRef = useRef<THREE.Mesh>(null)
  const light1Ref = useRef<THREE.PointLight>(null)
  const light2Ref = useRef<THREE.PointLight>(null)

  const targetAccent = useMemo(() => new THREE.Color('#38BDF8'), [])
  const currentAccent = useMemo(() => new THREE.Color('#38BDF8'), [])

  const liquidUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistortion: { value: 0.065 },
      uFrequency: { value: 1.25 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color('#38BDF8') },
      uColorB: { value: new THREE.Color('#1D4ED8') },
      uAccent: { value: new THREE.Color('#CBD5E1') },
    }),
    []
  )

  const bgUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAccent: { value: new THREE.Color('#2563EB') },
      uScroll: { value: 0 },
    }),
    []
  )

  const { ribbonGeo1, ribbonGeo2 } = useMemo(() => {
    const segs = tier === 'mobile' ? 96 : 220
    const radialSegs = tier === 'mobile' ? 16 : 24
    const rPts1: THREE.Vector3[] = []
    const rPts2: THREE.Vector3[] = []
    for (let i = 0; i <= segs; i++) {
      const t = (i / segs) * Math.PI * 2
      rPts1.push(
        new THREE.Vector3(
          2.65 * Math.cos(t),
          1.95 * Math.sin(t),
          0.95 * Math.sin(2 * t)
        )
      )
      rPts2.push(
        new THREE.Vector3(
          2.35 * Math.cos(t + 1.1),
          2.35 * Math.sin(t + 1.1),
          0.85 * Math.cos(2 * t)
        )
      )
    }
    return {
      ribbonGeo1: new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(rPts1, true),
        segs,
        0.036,
        radialSegs,
        true
      ),
      ribbonGeo2: new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(rPts2, true),
        segs,
        0.028,
        radialSegs,
        true
      ),
    }
  }, [tier])

  useEffect(() => {
    return () => {
      ribbonGeo1.dispose()
      ribbonGeo2.dispose()
    }
  }, [ribbonGeo1, ribbonGeo2])

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.getElapsedTime()
    const scroll = scrollProgressRef.current
    const mx = mouseRef.current.x
    const my = mouseRef.current.y

    targetAccent.set(accentColorRef.current)
    currentAccent.lerp(targetAccent, Math.min(1, delta * 4))

    liquidUniforms.uTime.value = t
    liquidUniforms.uMouse.value.set(mx, my)
    liquidUniforms.uAccent.value.copy(currentAccent)
    liquidUniforms.uDistortion.value = 0.055 + Math.sin(scroll * Math.PI * 2) * 0.025

    bgUniforms.uTime.value = t
    bgUniforms.uMouse.value.set(mx, my)
    bgUniforms.uAccent.value.copy(currentAccent)
    bgUniforms.uScroll.value = scroll

    // Camera travels through space with scroll + subtle mouse parallax
    const targetCamX = mx * (tier === 'mobile' ? 0.25 : 0.65) + Math.sin(scroll * Math.PI * 2) * 1.1
    const targetCamY = my * (tier === 'mobile' ? 0.2 : 0.45) - scroll * 0.6
    const targetCamZ = 7.4 - Math.sin(scroll * Math.PI) * 1.6

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05)
    camera.lookAt(0, 0, 0)

    if (rootRef.current) {
      // Travelling sculpture across sections
      const xOffset = Math.sin(scroll * Math.PI * 2.5) * (tier === 'mobile' ? 0.4 : 1.5)
      const yOffset = Math.cos(scroll * Math.PI * 1.5) * 0.35
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, xOffset, 0.06)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, yOffset, 0.06)

      if (!reducedMotion) {
        rootRef.current.rotation.y += delta * 0.16
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          my * 0.35,
          0.05
        )
      }
      const baseScale = tier === 'mobile' ? 0.72 : tier === 'tablet' ? 0.88 : 1.0
      const scrollScale = baseScale * (1 - Math.sin(scroll * Math.PI) * 0.12)
      rootRef.current.scale.setScalar(scrollScale)
    }

    if (ringARef.current && !reducedMotion) {
      ringARef.current.rotation.z += delta * 0.24
      ringARef.current.rotation.x = 0.9 + Math.sin(t * 0.3) * 0.15
    }
    if (ringBRef.current && !reducedMotion) {
      ringBRef.current.rotation.y += delta * 0.28
      ringBRef.current.rotation.z = -0.7 + Math.cos(t * 0.25) * 0.15
    }
    if (ribbon1Ref.current && !reducedMotion) {
      ribbon1Ref.current.rotation.z += delta * 0.28
      ribbon1Ref.current.rotation.x = Math.sin(t * 0.4) * 0.3
    }
    if (ribbon2Ref.current && !reducedMotion) {
      ribbon2Ref.current.rotation.y -= delta * 0.32
      ribbon2Ref.current.rotation.z = Math.cos(t * 0.35) * 0.35
    }
    if (glassTorusRef.current && !reducedMotion) {
      glassTorusRef.current.rotation.x += delta * 0.22
      glassTorusRef.current.rotation.y -= delta * 0.18
    }

    if (light1Ref.current) {
      light1Ref.current.position.set(mx * 5, my * 5, 4)
      light1Ref.current.color.copy(currentAccent)
    }
    if (light2Ref.current) {
      light2Ref.current.position.set(-mx * 4, -my * 4, 3)
    }
  })

  const sphereSegs = tier === 'mobile' ? 64 : tier === 'tablet' ? 96 : 160
  const shardCount = tier === 'mobile' ? 45 : tier === 'tablet' ? 95 : 170
  const orbitalNodes = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2
        return [Math.cos(a) * 2.28, Math.sin(a) * 2.28, 0] as [number, number, number]
      }),
    []
  )

  return (
    <>
      {/* Ambient Background Shader Plane */}
      <mesh position={[0, 0, -10]} scale={[38, 24, 1]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          vertexShader={chaosFieldVertexShader}
          fragmentShader={chaosFieldFragmentShader}
          uniforms={bgUniforms}
          depthWrite={false}
        />
      </mesh>

      <ambientLight intensity={0.4} />
      <pointLight ref={light1Ref} position={[4, 4, 4]} intensity={45} color="#38BDF8" />
      <pointLight ref={light2Ref} position={[-4, -3, 3]} intensity={35} color="#2563EB" />
      <directionalLight position={[0, 6, 4]} intensity={1.85} color="#F8FAFC" />

      <group ref={rootRef}>
        <Float
          speed={reducedMotion ? 0 : 1.8}
          rotationIntensity={reducedMotion ? 0 : 0.3}
          floatIntensity={reducedMotion ? 0 : 0.45}
        >
          {/* Pure Round 8K Liquid-Chrome Sphere */}
          <mesh>
            <sphereGeometry args={[1.44, sphereSegs, sphereSegs]} />
            <shaderMaterial
              vertexShader={liquidChromeVertexShader}
              fragmentShader={liquidChromeFragmentShader}
              uniforms={liquidUniforms}
            />
          </mesh>

          {/* Translucent Glass Torus Ring */}
          <mesh ref={glassTorusRef} rotation={[0.6, 0.2, 0]}>
            <torusGeometry args={[2.02, 0.11, tier === 'mobile' ? 24 : 48, tier === 'mobile' ? 64 : 180]} />
            <meshPhysicalMaterial
              color="#F8FAFC"
              metalness={0.18}
              roughness={0.05}
              transmission={tier === 'mobile' ? 0.5 : 0.85}
              thickness={0.8}
              ior={1.45}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Gyroscopic Meridian Ring A + Round Satellite Pearls */}
          <mesh ref={ringARef} rotation={[0.9, 0.3, 0]}>
            <torusGeometry args={[2.28, 0.022, 16, tier === 'mobile' ? 64 : 160]} />
            <meshStandardMaterial
              color="#38BDF8"
              metalness={0.95}
              roughness={0.1}
              emissive="#1D4ED8"
              emissiveIntensity={0.45}
            />
            {orbitalNodes.map((pos, idx) => (
              <mesh key={idx} position={pos}>
                <sphereGeometry args={[0.065, 24, 24]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#F8FAFC' : '#38BDF8'}
                  metalness={0.9}
                  roughness={0.1}
                  emissive={idx % 2 === 0 ? '#CBD5E1' : '#38BDF8'}
                  emissiveIntensity={0.6}
                />
              </mesh>
            ))}
          </mesh>

          {/* Gyroscopic Meridian Ring B */}
          <mesh ref={ringBRef} rotation={[-0.5, 0.8, -0.7]}>
            <torusGeometry args={[2.46, 0.016, 16, tier === 'mobile' ? 64 : 160]} />
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.95}
              roughness={0.14}
              emissive="#334155"
              emissiveIntensity={0.25}
            />
          </mesh>

          {/* Twisting Metallic Ribbons */}
          <mesh ref={ribbon1Ref} geometry={ribbonGeo1}>
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.95}
              roughness={0.12}
              emissive="#1D4ED8"
              emissiveIntensity={0.25}
            />
          </mesh>
          <mesh ref={ribbon2Ref} geometry={ribbonGeo2}>
            <meshStandardMaterial
              color="#38BDF8"
              metalness={0.95}
              roughness={0.1}
              emissive="#0F172A"
              emissiveIntensity={0.25}
            />
          </mesh>
        </Float>
      </group>

      <InstancedChaosShards count={shardCount} reducedMotion={reducedMotion} />
    </>
  )
}

export function UniverseCanvas(props: UniverseProps) {
  if (!props.webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(56,189,248,0.18), transparent 55%), radial-gradient(circle at 75% 65%, rgba(37,99,235,0.20), transparent 55%), #07080C',
        }}
      />
    )
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Suspense fallback={null}>
        <Canvas
          dpr={props.tier === 'mobile' ? [1, 1.5] : [1, 2.5]}
          camera={{ position: [0, 0, 7.4], fov: 46 }}
          gl={{
            antialias: props.tier !== 'mobile',
            powerPreference: 'high-performance',
            alpha: false,
          }}
        >
          <ChaosCoreScene
            mouseRef={props.mouseRef}
            scrollProgressRef={props.scrollProgressRef}
            accentColorRef={props.accentColorRef}
            tier={props.tier}
            reducedMotion={props.reducedMotion}
          />
        </Canvas>
      </Suspense>
    </div>
  )
}
