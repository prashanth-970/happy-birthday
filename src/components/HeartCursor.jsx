import { useEffect, useRef } from 'react'

const EMOJIS = ['❤', '💕', '💖', '💗', '💞']

export default function HeartCursor() {
  const cursorRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    // Skip on touch devices
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const cursor = cursorRef.current

    let mouseX = -9999, mouseY = -9999
    let prevX = -9999, prevY = -9999
    let lastSpawn = 0
    const hearts = []

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate(${mouseX - 14}px, ${mouseY - 14}px)`

      const vx = mouseX - prevX
      const vy = mouseY - prevY
      const speed = Math.hypot(vx, vy)

      if (prevX < -9000) {
        prevX = mouseX; prevY = mouseY
        return
      }

      const now = performance.now()
      if (speed > 1.5 && now - lastSpawn > 25) {
        lastSpawn = now
        const count = Math.min(3, Math.max(1, Math.floor(speed / 10)))

        for (let i = 0; i < count; i++) {
          const backX = mouseX - vx * 0.5 + (Math.random() - 0.5) * 12
          const backY = mouseY - vy * 0.5 + (Math.random() - 0.5) * 12

          hearts.push({
            x: backX,
            y: backY,
            vx: -vx * 0.15 + (Math.random() - 0.5) * 1.2,
            vy: -vy * 0.15 + (Math.random() - 0.5) * 1.2 + 0.5,
            size: 14 + Math.random() * 14,
            rot: (Math.random() - 0.5) * 0.6,
            vrot: (Math.random() - 0.5) * 0.05,
            life: 1,
            decay: 0.012 + Math.random() * 0.012,
            emoji: EMOJIS[(Math.random() * EMOJIS.length) | 0],
          })
        }
      }
      prevX = mouseX; prevY = mouseY
    }

    const onLeave = () => { cursor.style.transform = 'translate(-9999px,-9999px)' }

    const onClick = (e) => {
      for (let i = 0; i < 18; i++) {
        const angle = (i / 18) * Math.PI * 2
        const speed = 2 + Math.random() * 3
        hearts.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1,
          size: 18 + Math.random() * 14,
          rot: (Math.random() - 0.5) * 0.8,
          vrot: (Math.random() - 0.5) * 0.08,
          life: 1,
          decay: 0.014,
          emoji: EMOJIS[(Math.random() * EMOJIS.length) | 0],
        })
      }
    }

    let raf
    const loop = () => {
      raf = requestAnimationFrame(loop)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i]
        h.x += h.vx
        h.y += h.vy
        h.vy += 0.04
        h.vx *= 0.985
        h.rot += h.vrot
        h.life -= h.decay

        if (h.life <= 0) { hearts.splice(i, 1); continue }

        ctx.save()
        ctx.translate(h.x, h.y)
        ctx.rotate(h.rot)
        ctx.globalAlpha = Math.max(0, h.life)
        ctx.font = `${h.size * (0.4 + 0.6 * h.life)}px "Apple Color Emoji", "Segoe UI Emoji", serif`
        ctx.fillText(h.emoji, 0, 0)
        ctx.restore()
      }
      ctx.globalAlpha = 1
    }
    loop()

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('click', onClick)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('click', onClick)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden
        className="fixed top-0 left-0 pointer-events-none select-none"
        style={{
          transform: 'translate(-9999px,-9999px)',
          zIndex: 9999,
          willChange: 'transform',
          transition: 'transform 0.04s linear',
          filter: 'drop-shadow(0 0 10px rgba(255,75,110,0.85)) drop-shadow(0 3px 4px rgba(0,0,0,0.5))',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24">
          <defs>
            <linearGradient id="cursor-heart" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff7a94" />
              <stop offset="60%" stopColor="#ff3b60" />
              <stop offset="100%" stopColor="#b31d3a" />
            </linearGradient>
          </defs>
          <path
            d="M12 21s-7-4.35-7-10a4.5 4.5 0 0 1 8-2.86A4.5 4.5 0 0 1 19 11c0 5.65-7 10-7 10z"
            fill="url(#cursor-heart)"
            stroke="#ff4b6e"
            strokeWidth="1"
          />
        </svg>
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 9998 }}
      />
    </>
  )
}
