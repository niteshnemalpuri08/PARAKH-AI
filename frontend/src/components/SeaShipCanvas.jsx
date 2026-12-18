import { useEffect, useRef } from 'react'

/**
 * Animated sea, sun, sailing ship, and triggerable energy/particle blast canvas
 * inspired by the GIET Innotech sea/aura/boom effects.
 */
export default function SeaShipCanvas({ blastKey = 0, className = '' }) {
  const canvasRef = useRef(null)
  const blastQueueRef = useRef([])

  useEffect(() => {
    if (blastKey > 0) {
      blastQueueRef.current.push({ triggerAt: performance.now() })
    }
  }, [blastKey])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 1
    let height = 1
    let rafId = 0

    let sparks = []
    let shockwaves = []
    let bolts = []

    const spawnBlast = (originX, originY) => {
      shockwaves.push({ x: originX, y: originY, radius: 10, alpha: 1 })
      for (let i = 0; i < 48; i++) {
        const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25
        const speed = 2.2 + Math.random() * 5.8
        sparks.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          life: 1,
          size: 2 + Math.random() * 3.2,
          color: i % 3 === 0 ? '#FF3C00' : i % 3 === 1 ? '#F0BA34' : '#5AB4F2',
        })
      }

      // Jagged aura lightning arc
      const pts = []
      let bx = originX
      let by = 0
      while (by < originY) {
        pts.push([bx, by])
        bx += (Math.random() - 0.5) * 48
        by += 22 + Math.random() * 24
      }
      pts.push([originX, originY])
      bolts.push({ pts, life: 14 })
    }

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth || window.innerWidth
      height = canvas.clientHeight || 360
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const render = (t) => {
      ctx.clearRect(0, 0, width, height)

      // Glowing sun on upper right
      const sunX = width * 0.8
      const sunY = height * 0.26
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, height * 0.58)
      sunGrad.addColorStop(0, 'rgba(255, 214, 10, 0.36)')
      sunGrad.addColorStop(0.35, 'rgba(255, 60, 0, 0.16)')
      sunGrad.addColorStop(1, 'rgba(255, 60, 0, 0)')
      ctx.fillStyle = sunGrad
      ctx.fillRect(0, 0, width, height)

      // Drifting clouds
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)'
      for (let i = 0; i < 4; i++) {
        const cx = ((t * 0.012 * (1 + i * 0.25) + i * 310) % (width + 340)) - 170
        const cy = height * (0.14 + i * 0.09)
        for (let k = 0; k < 4; k++) {
          ctx.beginPath()
          ctx.ellipse(cx + k * 38 - 55, cy - (k % 2) * 8, 52 - k * 6, 20, 0, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Sailing ship
      const shipX = ((t * 0.045) % (width + 360)) - 180
      const shipY = height * 0.78 - 6 + Math.sin(t / 500) * 6

      // Trigger queued blasts right at ship location
      if (blastQueueRef.current.length > 0) {
        blastQueueRef.current.shift()
        spawnBlast(Math.min(Math.max(shipX, width * 0.2), width * 0.8), shipY - 30)
      }

      ctx.save()
      ctx.translate(shipX, shipY)
      ctx.rotate(Math.sin(t / 600) * 0.045)
      // Hull
      ctx.fillStyle = '#3a2410'
      ctx.beginPath()
      ctx.moveTo(-58, 0)
      ctx.lineTo(68, 0)
      ctx.lineTo(48, 24)
      ctx.lineTo(-42, 24)
      ctx.closePath()
      ctx.fill()
      // Mast
      ctx.fillStyle = '#c8a46b'
      ctx.fillRect(-2, -90, 4, 90)
      // Sails
      ctx.fillStyle = 'rgba(243, 244, 250, 0.9)'
      ctx.beginPath()
      ctx.moveTo(4, -84)
      ctx.quadraticCurveTo(52, -58, 38, -14)
      ctx.lineTo(4, -14)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(-4, -78)
      ctx.quadraticCurveTo(-42, -54, -34, -20)
      ctx.lineTo(-4, -20)
      ctx.closePath()
      ctx.fill()
      // Sun-gold flag
      ctx.fillStyle = '#ff3c00'
      ctx.fillRect(2, -98, 18, 9)
      ctx.restore()

      // 4 layered ocean waves
      for (let k = 0; k < 4; k++) {
        ctx.fillStyle = `rgba(46, 155, 230, ${0.13 + k * 0.07})`
        ctx.beginPath()
        ctx.moveTo(0, height)
        for (let x = 0; x <= width + 12; x += 12) {
          const waveY =
            height * (0.78 + k * 0.052) +
            Math.sin(x / (88 + k * 20) + (t / (580 + k * 140)) * (k % 2 ? -1 : 1) + k) *
              (8 + k * 3)
          ctx.lineTo(x, waveY)
        }
        ctx.lineTo(width, height)
        ctx.closePath()
        ctx.fill()
      }

      // Blast shockwaves
      shockwaves = shockwaves.filter((w) => w.alpha > 0.02)
      for (const w of shockwaves) {
        w.radius += 7
        w.alpha *= 0.92
        ctx.strokeStyle = `rgba(240, 186, 52, ${w.alpha})`
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Blast sparks
      sparks = sparks.filter((s) => s.life > 0.03)
      for (const s of sparks) {
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.09
        s.life *= 0.96
        ctx.globalAlpha = s.life
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // Lightning aura flash
      bolts = bolts.filter((b) => b.life > 0)
      for (const b of bolts) {
        b.life -= 1
        ctx.fillStyle = `rgba(255, 190, 90, ${b.life / 85})`
        ctx.fillRect(0, 0, width, height)
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 2.5
        ctx.shadowBlur = 16
        ctx.shadowColor = '#f0ba34'
        ctx.beginPath()
        b.pts.forEach(([px, py], idx) => (idx ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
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
