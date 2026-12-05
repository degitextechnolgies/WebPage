import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PreloaderProps {
  onComplete: () => void
  reducedMotion: boolean
}

export function Preloader({ onComplete, reducedMotion }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const doneRef = useRef(false)

  const finish = () => {
    if (doneRef.current) return
    doneRef.current = true
    setExiting(true)
    window.setTimeout(onComplete, reducedMotion ? 100 : 650)
  }

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100)
      const t = window.setTimeout(finish, 250)
      return () => window.clearTimeout(t)
    }

    const start = performance.now()
    const duration = 1750 // fast, punchy <2s intro
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(1, elapsed / duration)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - raw, 3)
      const pct = Math.round(eased * 100)
      setProgress(pct)
      if (raw < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        window.setTimeout(finish, 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [reducedMotion])

  // Lightweight 3D-projected rotating wireframe polyhedron (avoids extra WebGL context)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reducedMotion) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    const phi = (1 + Math.sqrt(5)) / 2
    const vertices: [number, number, number][] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ]
    const edges: [number, number][] = [
      [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
      [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
      [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
      [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
      [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
      [0, 1], [3, 4], [9, 5], [4, 11], [2, 10],
    ]

    const render = (time: number) => {
      const t = time * 0.0012
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const reveal = Math.min(1, progress / 65 + 0.15)
      const scale = 36 * reveal

      const projected = vertices.map(([x, y, z]) => {
        // Rotate Y then X
        const cosY = Math.cos(t)
        const sinY = Math.sin(t)
        const x1 = x * cosY - z * sinY
        const z1 = z * cosY + x * sinY

        const cosX = Math.cos(t * 0.7)
        const sinX = Math.sin(t * 0.7)
        const y2 = y * cosX - z1 * sinX
        const z2 = z1 * cosX + y * sinX

        const perspective = 3.6 / (3.6 - z2 * 0.45)
        return [w / 2 + x1 * scale * perspective, h / 2 + y2 * scale * perspective]
      })

      ctx.lineWidth = 1.4
      const grad = ctx.createLinearGradient(0, 0, w, h)
      grad.addColorStop(0, '#1D4ED8')
      grad.addColorStop(0.5, '#38BDF8')
      grad.addColorStop(1, '#CBD5E1')
      ctx.strokeStyle = grad
      ctx.globalAlpha = reveal

      ctx.beginPath()
      for (const [a, b] of edges) {
        ctx.moveTo(projected[a][0], projected[a][1])
        ctx.lineTo(projected[b][0], projected[b][1])
      }
      ctx.stroke()

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [progress, reducedMotion])

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#07080C] px-6 py-8 text-[#F8FAFC]"
        >
          {/* Top bar */}
          <div className="flex w-full max-w-6xl items-center justify-between font-mono-tech text-xs tracking-[0.2em] text-slate-400">
            <span>DEGITEX // DIMENSION_INIT</span>
            <button
              type="button"
              onClick={finish}
              className="rounded-full border border-slate-700 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#F8FAFC] transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              Skip Intro →
            </button>
          </div>

          {/* Center Glitch Logo + 3D Object */}
          <div className="relative flex flex-col items-center justify-center">
            <canvas
              ref={canvasRef}
              width={220}
              height={220}
              className="mb-4 opacity-90"
              aria-hidden="true"
            />
            <div className="glitch-active select-none text-center">
              <h1
                data-text="DEGITEX"
                className="glitch-text font-display text-5xl font-extrabold tracking-[0.14em] sm:text-7xl md:text-8xl"
              >
                DEGITEX
              </h1>
            </div>
            <p className="mt-3 font-mono-tech text-xs uppercase tracking-[0.35em] text-[#38BDF8]">
              Entering Experimental Reality
            </p>
          </div>

          {/* Bottom Progress */}
          <div className="w-full max-w-2xl">
            <div className="mb-2 flex items-end justify-between font-mono-tech">
              <span className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                Loading Shaders &amp; Geometry
              </span>
              <span className="text-2xl font-bold tabular-nums text-[#38BDF8]">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden bg-slate-800">
              <div
                className="h-full transition-all duration-75"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #1D4ED8, #38BDF8, #F8FAFC)',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
