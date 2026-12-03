import { useEffect, useRef } from 'react'

const COLORS = [
  '#e9c46a', // gold
  '#f4c84a', // deeper gold
  '#ff8ca6', // pink
  '#a7f0b4', // mint
  '#fff4d6', // cream
  '#ff4b6e', // rose
]

export default function Confetti({ duration = 7000, count = 180 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    // Skip entirely for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(2, window.devicePixelRatio || 1)

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const W = () => window.innerWidth
    const H = () => window.innerHeight

    const particles = Array.from({ length: count }, () => spawn())
    function spawn() {
      return {
        x: Math.random() * W(),
        y: -20 - Math.random() * 500,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 2 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.3,
        size: 4 + Math.random() * 7,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        shape: Math.random() < 0.3 ? 'circle' : 'rect',
        swing: Math.random() * 1.6 + 0.6,
        swingOffset: Math.random() * Math.PI * 2,
      }
    }

    const start = performance.now()
    let raf = 0

    const loop = (t) => {
      const elapsed = t - start
      const fadeStart = duration - 1800
      const alpha =
        elapsed > fadeStart ? Math.max(0, 1 - (elapsed - fadeStart) / 1800) : 1

      ctx.clearRect(0, 0, W(), H())
      ctx.globalAlpha = alpha

      for (const p of particles) {
        p.x += Math.sin(t * 0.002 + p.swingOffset) * p.swing + p.vx * 0.3
        p.y += p.vy
        p.rot += p.vrot
        p.vy += 0.03

        // Recycle while still in the active phase
        if (p.y > H() + 24 && elapsed < duration - 2200) {
          p.y = -20
          p.x = Math.random() * W()
          p.vy = 2 + Math.random() * 4
        }

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3.5, p.size, p.size / 1.6)
        }
        ctx.restore()
      }

      ctx.globalAlpha = 1

      if (elapsed < duration) {
        raf = requestAnimationFrame(loop)
      } else {
        // All done — clear canvas and release
        ctx.clearRect(0, 0, W(), H())
      }
    }

    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [duration, count])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 60 }}
    />
  )
}
