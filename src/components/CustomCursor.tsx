import { useEffect, useRef, useState } from 'react'

export function CustomCursor({ reducedMotion }: { reducedMotion: boolean }) {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [variant, setVariant] = useState<'default' | 'pointer' | 'label'>('default')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFine || reducedMotion) return

    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor], a, button')
      if (target) {
        const customLabel = target.getAttribute('data-cursor')
        if (customLabel) {
          setLabel(customLabel)
          setVariant('label')
        } else {
          setLabel('')
          setVariant('pointer')
        }
      } else {
        setLabel('')
        setVariant('default')
      }
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [reducedMotion])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-[#38BDF8] mix-blend-difference transition-transform duration-75"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[89] flex items-center justify-center rounded-full border transition-all duration-200 ${
          variant === 'label'
            ? 'h-20 w-20 border-[#38BDF8] bg-[#38BDF8]/15 backdrop-blur-sm'
            : variant === 'pointer'
            ? 'h-12 w-12 border-[#3B82F6] bg-[#3B82F6]/15'
            : 'h-8 w-8 border-slate-400/50'
        }`}
      >
        {label && (
          <span className="font-mono-tech text-[10px] font-bold tracking-[0.18em] text-white">
            {label}
          </span>
        )}
      </div>
    </>
  )
}
