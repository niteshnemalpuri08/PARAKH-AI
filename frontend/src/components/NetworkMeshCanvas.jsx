import { useEffect, useRef } from 'react'

/**
 * Interactive 2D particle network constellation inspired by the GIET Innotech hero mesh.
 */
export default function NetworkMeshCanvas({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let particles = []
    let rafId = 0
    const pointer = { x: -999, y: -999 }

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.offsetWidth || window.innerWidth
      height = canvas.offsetHeight || window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(85, Math.max(28, Math.round((width * height) / 15000)))
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        accent: idx % 3 === 0 ? 'gold' : idx % 5 === 0 ? 'sun' : 'blue',
      }))
    }

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }

    const onPointerLeave = () => {
      pointer.x = -999
      pointer.y = -999
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove)
    document.documentElement.addEventListener('pointerleave', onPointerLeave)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const distSq = dx * dx + dy * dy
        if (distSq < 15000 && distSq > 0) {
          p.x += dx / 55
          p.y += dy / 55
        }
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 135) {
            ctx.strokeStyle = `rgba(46, 155, 230, ${0.34 * (1 - dist / 135)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        ctx.fillStyle =
          a.accent === 'gold' ? '#F0BA34' : a.accent === 'sun' ? '#FF5A1F' : '#2E9BE6'
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.accent === 'blue' ? 1.8 : 2.5, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  )
}
