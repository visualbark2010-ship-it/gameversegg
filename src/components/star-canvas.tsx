import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  twinkleSpeed: number
  twinklePhase: number
  vx: number
  vy: number
}

interface Particle {
  x: number
  y: number
  size: number
  opacity: number
  color: string
  vx: number
  vy: number
  life: number
  maxLife: number
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  length: number
  opacity: number
  active: boolean
  trail: { x: number; y: number }[]
}

const NEON_COLORS = ["#9333ea", "#3b82f6", "#06b6d4", "#e879f9", "#8b5cf6"]

function spawnMeteor(w: number, _h: number): Meteor {
  const startX = Math.random() * w * 0.6 + w * 0.1
  const speed = 14 + Math.random() * 8
  const angle = 0.35 + Math.random() * 0.2
  return {
    x: startX,
    y: -20,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: 120 + Math.random() * 100,
    opacity: 1,
    active: true,
    trail: [],
  }
}

export function StarCanvas({ lightMode = false }: { lightMode?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const lightModeRef = useRef(lightMode)
  const stateRef = useRef<{
    stars: Star[]
    particles: Particle[]
    meteor: Meteor | null
    time: number
    animId: number
    lastMeteorTime: number
  }>({ stars: [], particles: [], meteor: null, time: 0, animId: 0, lastMeteorTime: 0 })

  // Keep ref in sync without restarting the animation
  useEffect(() => {
    lightModeRef.current = lightMode
  }, [lightMode])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const state = stateRef.current

    const initStars = (w: number, h: number) => {
      state.stars = Array.from({ length: 260 }, () => {
        const speed = Math.random() * 0.08 + 0.01
        const angle = Math.random() * Math.PI * 2
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size: Math.random() * 1.8 + 0.3,
          opacity: Math.random() * 0.6 + 0.2,
          twinkleSpeed: Math.random() * 0.025 + 0.005,
          twinklePhase: Math.random() * Math.PI * 2,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
        }
      })
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars(canvas.width, canvas.height)
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
      for (let i = 0; i < 2; i++) {
        state.particles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          size: Math.random() * 2.5 + 0.5,
          opacity: 0.9,
          color: NEON_COLORS[Math.floor(Math.random() * NEON_COLORS.length)],
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5 - 0.8,
          life: 0,
          maxLife: 35 + Math.random() * 25,
        })
      }
    }

    const drawNebula = (x: number, y: number, r: number, rv: number, gv: number, bv: number, alpha: number) => {
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
      grad.addColorStop(0, `rgba(${rv},${gv},${bv},${alpha})`)
      grad.addColorStop(0.4, `rgba(${rv},${gv},${bv},${alpha * 0.5})`)
      grad.addColorStop(1, `rgba(${rv},${gv},${bv},0)`)
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawAuroraBand = (t: number, w: number, h: number) => {
      // Horizontal aurora bands across the top 40% of screen
      for (let band = 0; band < 3; band++) {
        const baseY = h * (0.05 + band * 0.08)
        ctx.beginPath()
        ctx.moveTo(0, baseY)
        for (let x = 0; x <= w; x += 20) {
          const wave = Math.sin(x * 0.003 + t * 0.4 + band * 2) * 30 +
                       Math.sin(x * 0.007 + t * 0.25 + band) * 18
          ctx.lineTo(x, baseY + wave)
        }
        ctx.lineTo(w, 0)
        ctx.lineTo(0, 0)
        ctx.closePath()

        const colors = [
          [147, 51, 234, 0.03 + band * 0.01],
          [59, 130, 246, 0.025 + band * 0.008],
          [6, 182, 212, 0.02 + band * 0.006],
        ]
        const [r, g, b, a] = colors[band % colors.length]
        const grad = ctx.createLinearGradient(0, baseY - 60, 0, baseY + 60)
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`)
        grad.addColorStop(0.5, `rgba(${r},${g},${b},${a})`)
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
        ctx.fillStyle = grad
        ctx.fill()
      }
    }

    const draw = () => {
      const t = ++state.time
      const w = canvas.width
      const h = canvas.height
      const ts = t * 0.004
      const now = t

      ctx.clearRect(0, 0, w, h)

      const isLightMode = lightModeRef.current
      const nebulaScale = isLightMode ? 0.5 : 1

      // Aurora bands
      ctx.save()
      ctx.globalCompositeOperation = isLightMode ? "multiply" : "screen"
      drawAuroraBand(ts, w, h)

      // Nebula blobs
      drawNebula(w * 0.25 + Math.sin(ts * 0.7) * w * 0.08, h * 0.25 + Math.cos(ts * 0.5) * h * 0.08, w * 0.38, 147, 51, 234, 0.12 * nebulaScale)
      drawNebula(w * 0.75 + Math.sin(ts * 0.5) * w * 0.07, h * 0.45 + Math.cos(ts * 0.7) * h * 0.08, w * 0.32, 59, 130, 246, 0.09 * nebulaScale)
      drawNebula(w * 0.5 + Math.sin(ts * 0.3) * w * 0.12, h * 0.75 + Math.cos(ts * 0.4) * h * 0.07, w * 0.28, 6, 182, 212, 0.08 * nebulaScale)
      drawNebula(w * 0.1 + Math.sin(ts * 0.6) * w * 0.06, h * 0.65 + Math.cos(ts * 0.3) * h * 0.1, w * 0.22, 232, 121, 249, 0.07 * nebulaScale)
      ctx.restore()

      // Mouse glow
      const mx = mouseRef.current.x
      const my = mouseRef.current.y
      if (mx > 0 && my > 0) {
        ctx.save()
        ctx.globalCompositeOperation = "screen"
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 120)
        glow.addColorStop(0, "rgba(147,51,234,0.12)")
        glow.addColorStop(0.5, "rgba(59,130,246,0.05)")
        glow.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = glow
        ctx.fillRect(mx - 120, my - 120, 240, 240)
        ctx.restore()
      }

      // Moving stars
      const isLight = lightModeRef.current
      for (const star of state.stars) {
        // Drift
        star.x += star.vx
        star.y += star.vy
        // Wrap around
        if (star.x < -2) star.x = w + 2
        if (star.x > w + 2) star.x = -2
        if (star.y < -2) star.y = h + 2
        if (star.y > h + 2) star.y = -2

        const twinkle = Math.sin(t * star.twinkleSpeed + star.twinklePhase)
        const op = Math.max(0, Math.min(1, star.opacity + twinkle * 0.25))

        // Light mode: dark navy/blue stars visible on light backgrounds
        const starColor = isLight
          ? `rgba(80, 100, 180, ${op * 0.5})`
          : `rgba(230, 235, 255, ${op})`
        const glowColor = isLight
          ? `rgba(60, 80, 160, ${op * 0.15})`
          : `rgba(200, 210, 255, ${op * 0.2})`

        if (star.size > 1.2) {
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2)
          ctx.fillStyle = glowColor
          ctx.fill()
        }
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = starColor
        ctx.fill()
      }

      // Meteor: fire every 20 seconds (~1200 frames at 60fps)
      if (!state.meteor && now - state.lastMeteorTime > 1200) {
        state.meteor = spawnMeteor(w, h)
        state.lastMeteorTime = now
      }

      if (state.meteor) {
        const m = state.meteor
        // Record trail
        m.trail.push({ x: m.x, y: m.y })
        if (m.trail.length > 24) m.trail.shift()

        m.x += m.vx
        m.y += m.vy
        m.opacity -= 0.012

        // Draw meteor trail
        if (m.trail.length > 1) {
          for (let i = 1; i < m.trail.length; i++) {
            const pct = i / m.trail.length
            const alpha = pct * m.opacity * 0.9
            ctx.save()
            ctx.globalCompositeOperation = "screen"
            ctx.strokeStyle = `rgba(220, 200, 255, ${alpha})`
            ctx.lineWidth = pct * 2.5
            ctx.beginPath()
            ctx.moveTo(m.trail[i - 1].x, m.trail[i - 1].y)
            ctx.lineTo(m.trail[i].x, m.trail[i].y)
            ctx.stroke()
            ctx.restore()
          }
        }

        // Meteor head glow
        ctx.save()
        ctx.globalCompositeOperation = "screen"
        const headGlow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 12)
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${m.opacity})`)
        headGlow.addColorStop(0.3, `rgba(200, 180, 255, ${m.opacity * 0.6})`)
        headGlow.addColorStop(1, "rgba(0,0,0,0)")
        ctx.fillStyle = headGlow
        ctx.beginPath()
        ctx.arc(m.x, m.y, 12, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        // Deactivate if out of bounds or faded
        if (m.x > w + 100 || m.y > h + 100 || m.opacity <= 0) {
          state.meteor = null
        }
      }

      // Mouse particles
      state.particles = state.particles.filter((p) => p.life < p.maxLife)
      for (const p of state.particles) {
        p.life++
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.04
        p.opacity = (1 - p.life / p.maxLife) * 0.85
        p.size *= 0.97
        ctx.globalAlpha = p.opacity
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(0.1, p.size), 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
        ctx.globalAlpha = 1
      }

      state.animId = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", handleMouseMove)
    draw()

    return () => {
      cancelAnimationFrame(state.animId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />
}
