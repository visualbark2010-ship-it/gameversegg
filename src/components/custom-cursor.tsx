import { useEffect, useRef, useState } from "react"
import { useSiteSettings } from "@/components/site-settings"
import { useTheme } from "@/components/theme-provider"

export type CursorStyle = "glow" | "minimal" | "trail" | "neon" | "retro" | "dot" | "ring" | "cyber" | "energy" | "gaming" | "crosshair" | "galaxy"

// Per-style visual config applied to the DOM elements
function applyStyleVisuals(
  ring: HTMLDivElement,
  dot: HTMLDivElement | null,
  trail: HTMLDivElement,
  style: CursorStyle,
  accentColor: string,
  isDark: boolean,
  trailOpacity: number,
) {
  // Reset common styles
  ring.style.borderRadius = "50%"
  ring.style.borderWidth = "1.5px"
  ring.style.borderStyle = "solid"
  ring.style.animation = ""

  const alpha1 = isDark ? 40 : 30
  const alpha2 = isDark ? 15 : 10

  switch (style) {
    case "minimal":
    case "dot":
      ring.style.borderColor = accentColor.replace(")", ` / ${alpha1}%)`)
      ring.style.boxShadow = "none"
      ring.style.borderWidth = "1px"
      trail.style.background = "transparent"
      if (dot) {
        dot.style.background = accentColor
        dot.style.boxShadow = `0 0 4px ${accentColor}`
      }
      break

    case "retro":
      ring.style.borderRadius = "3px"
      ring.style.borderColor = accentColor
      ring.style.boxShadow = `0 0 0 1px ${accentColor.replace(")", " / 20%)")}, 2px 2px 0 ${accentColor.replace(")", " / 30%)")}`
      ring.style.borderWidth = "2px"
      trail.style.background = "transparent"
      if (dot) {
        dot.style.background = accentColor
        dot.style.borderRadius = "2px"
        dot.style.boxShadow = `0 0 4px ${accentColor}`
      }
      break

    case "cyber":
      ring.style.borderRadius = "4px"
      ring.style.transform = ring.style.transform // keep transform managed by animator
      ring.style.borderColor = accentColor
      ring.style.boxShadow = `0 0 12px ${accentColor.replace(")", " / 60%)")}, inset 0 0 8px ${accentColor.replace(")", ` / ${alpha2}%`)}`
      ring.style.borderWidth = "2px"
      trail.style.background = `radial-gradient(circle, ${accentColor.replace(")", ` / ${trailOpacity * 0.7})`)}, transparent 70%)`
      if (dot) {
        dot.style.background = accentColor
        dot.style.borderRadius = "2px"
        dot.style.boxShadow = `0 0 8px ${accentColor}`
      }
      break

    case "neon":
    case "energy":
      ring.style.borderColor = accentColor
      ring.style.boxShadow = `0 0 16px ${accentColor.replace(")", " / 80%)")}, 0 0 30px ${accentColor.replace(")", " / 40%)")}, inset 0 0 12px ${accentColor.replace(")", ` / ${alpha2}%`)}`
      ring.style.borderWidth = "2px"
      trail.style.background = `radial-gradient(circle, ${accentColor.replace(")", ` / ${trailOpacity})`)}, transparent 60%)`
      if (dot) {
        dot.style.background = "white"
        dot.style.boxShadow = `0 0 8px ${accentColor}, 0 0 20px ${accentColor.replace(")", " / 80%)")}`
      }
      break

    case "trail":
      ring.style.borderColor = accentColor.replace(")", ` / ${alpha1}%)`)
      ring.style.boxShadow = `0 0 8px ${accentColor.replace(")", " / 30%)")}`
      trail.style.background = `radial-gradient(ellipse 60% 40%, ${accentColor.replace(")", ` / ${trailOpacity})`)}, transparent 80%)`
      if (dot) {
        dot.style.background = accentColor
        dot.style.boxShadow = `0 0 6px ${accentColor}`
      }
      break

    case "ring":
      ring.style.borderColor = accentColor
      ring.style.boxShadow = `0 0 12px ${accentColor.replace(")", " / 50%)")}, inset 0 0 8px ${accentColor.replace(")", ` / ${alpha2}%`)}`
      ring.style.borderWidth = "2px"
      trail.style.background = "transparent"
      // ring only — dot hidden via sizes.dot === 0
      break

    case "gaming":
      ring.style.borderColor = accentColor
      ring.style.boxShadow = `0 0 10px ${accentColor.replace(")", " / 50%)")}`
      ring.style.borderWidth = "1.5px"
      // Add notches via outline trick
      ring.style.outline = `2px solid ${accentColor.replace(")", " / 15%)")}`
      ring.style.outlineOffset = "4px"
      trail.style.background = "transparent"
      if (dot) {
        dot.style.background = accentColor
        dot.style.borderRadius = "1px"
        dot.style.boxShadow = `0 0 4px ${accentColor}`
        dot.style.width = "2px"
      }
      break

    case "crosshair":
      ring.style.borderColor = accentColor.replace(")", " / 60%)")
      ring.style.boxShadow = `0 0 6px ${accentColor.replace(")", " / 40%)")}`
      ring.style.borderWidth = "1px"
      trail.style.background = "transparent"
      if (dot) {
        // Make crosshair lines via box-shadow
        dot.style.background = accentColor
        dot.style.borderRadius = "0"
        dot.style.width = "12px"
        dot.style.height = "1px"
        dot.style.boxShadow = `0 6px 0 ${accentColor}, 0 -6px 0 ${accentColor}`
      }
      break

    case "galaxy":
      ring.style.borderColor = accentColor.replace(")", ` / ${alpha1}%)`)
      ring.style.boxShadow = `0 0 20px ${accentColor.replace(")", " / 60%)")}, 0 0 40px ${accentColor.replace(")", " / 20%)")}`
      ring.style.borderWidth = "1px"
      trail.style.background = `conic-gradient(from 0deg, ${accentColor.replace(")", ` / ${trailOpacity})`)}, transparent, ${accentColor.replace(")", ` / ${trailOpacity * 0.5})`)}, transparent)`
      if (dot) {
        dot.style.background = "white"
        dot.style.boxShadow = `0 0 6px ${accentColor}, 0 0 12px ${accentColor.replace(")", " / 60%)")}`
      }
      break

    default: // glow
      ring.style.borderColor = accentColor
      ring.style.boxShadow = `0 0 10px ${accentColor.replace(")", ` / ${alpha1}%)`)}, inset 0 0 6px ${accentColor.replace(")", ` / ${alpha2}%`)}`
      trail.style.background = `radial-gradient(circle, ${accentColor.replace(")", ` / ${trailOpacity})`)}, transparent 70%)`
      if (dot) {
        dot.style.background = accentColor
        dot.style.boxShadow = `0 0 6px ${accentColor}, 0 0 12px ${accentColor.replace(")", " / 60%)")}`
      }
      break
  }
}

export function CustomCursor() {
  const { settings } = useSiteSettings()
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const stateRef = useRef({
    mouseX: 0,
    mouseY: 0,
    ringX: 0,
    ringY: 0,
    trailX: 0,
    trailY: 0,
    animId: 0,
    visible: false,
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!settings.cursorEffectsEnabled || !mounted) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    const ring = ringRef.current
    const dot = dotRef.current
    const trail = trailRef.current
    if (!ring || !trail) return

    const state = stateRef.current
    const isDark = document.documentElement.classList.contains("dark")
    const accentColor = settings.accentColor
    const cursorStyle = settings.cursorStyle || "glow"
    const trailOpacity = (settings.cursorTrailIntensity / 100) * (isDark ? 0.3 : 0.2)

    // Apply per-style visuals
    applyStyleVisuals(ring, dot, trail, cursorStyle, accentColor, isDark, trailOpacity)

    // Preserve visibility state across style changes
    const wasVisible = state.visible
    if (!wasVisible) {
      ring.style.opacity = "0"
      if (dot) dot.style.opacity = "0"
      trail.style.opacity = "0"
    } else {
      ring.style.opacity = "1"
      if (dot) dot.style.opacity = "1"
      trail.style.opacity = "1"
    }

    const onMouseMove = (e: MouseEvent) => {
      state.mouseX = e.clientX
      state.mouseY = e.clientY

      // Dot always snaps to cursor
      if (dot) {
        const halfDot = dot.offsetWidth / 2
        dot.style.transform = `translate(${state.mouseX - halfDot}px, ${state.mouseY - halfDot}px)`
      }

      if (!state.visible) {
        state.visible = true
        ring.style.opacity = "1"
        if (dot) dot.style.opacity = "1"
        trail.style.opacity = "1"
      }
    }

    const onMouseLeave = () => {
      ring.style.opacity = "0"
      if (dot) dot.style.opacity = "0"
      trail.style.opacity = "0"
      state.visible = false
    }

    const onMouseEnter = () => {
      if (state.visible) {
        ring.style.opacity = "1"
        if (dot) dot.style.opacity = "1"
        trail.style.opacity = "1"
      }
    }

    const onMouseEnterInteractive = () => {
      ring.classList.add("is-hovering")
      ring.style.borderColor = accentColor
      ring.style.boxShadow = `0 0 20px ${accentColor.replace(")", " / 70%)")}, 0 0 40px ${accentColor.replace(")", " / 30%)")}`
    }
    const onMouseLeaveInteractive = () => {
      ring.classList.remove("is-hovering")
      applyStyleVisuals(ring, dot, trail, cursorStyle, accentColor, isDark, trailOpacity)
    }

    const onMouseEnterInput = () => {
      ring.style.opacity = "0"
      if (dot) dot.style.opacity = "0"
      trail.style.opacity = "0"
    }
    const onMouseLeaveInput = () => {
      if (state.visible) {
        ring.style.opacity = "1"
        if (dot) dot.style.opacity = "1"
        trail.style.opacity = "1"
      }
    }

    const animate = () => {
      state.ringX += (state.mouseX - state.ringX) * 0.18
      state.ringY += (state.mouseY - state.ringY) * 0.18
      state.trailX += (state.mouseX - state.trailX) * 0.08
      state.trailY += (state.mouseY - state.trailY) * 0.08

      const halfRing = ring.offsetWidth / 2
      const halfTrail = trail.offsetWidth / 2
      const vw = window.innerWidth
      const vh = window.innerHeight

      // Clamp ring so it stays fully visible
      const cx = Math.max(halfRing, Math.min(vw - halfRing, state.ringX))
      const cy = Math.max(halfRing, Math.min(vh - halfRing, state.ringY))
      const tx = Math.max(halfTrail, Math.min(vw - halfTrail, state.trailX))
      const ty = Math.max(halfTrail, Math.min(vh - halfTrail, state.trailY))

      ring.style.transform = `translate(${cx - halfRing}px, ${cy - halfRing}px)`
      trail.style.transform = `translate(${tx - halfTrail}px, ${ty - halfTrail}px)`
      state.animId = requestAnimationFrame(animate)
    }

    window.addEventListener("mousemove", onMouseMove)
    document.documentElement.addEventListener("mouseleave", onMouseLeave)
    document.documentElement.addEventListener("mouseenter", onMouseEnter)
    animate()

    const selector = "a, button, [role='button']"
    const attachAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnterInteractive)
        el.addEventListener("mouseleave", onMouseLeaveInteractive)
      })
      document.querySelectorAll("input, textarea, select, [contenteditable='true']").forEach((el) => {
        el.addEventListener("mouseenter", onMouseEnterInput)
        el.addEventListener("mouseleave", onMouseLeaveInput)
      })
    }
    attachAll()

    const observer = new MutationObserver(() => attachAll())
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(state.animId)
      window.removeEventListener("mousemove", onMouseMove)
      document.documentElement.removeEventListener("mouseleave", onMouseLeave)
      document.documentElement.removeEventListener("mouseenter", onMouseEnter)
      observer.disconnect()
    }
  }, [settings.cursorEffectsEnabled, settings.accentColor, settings.cursorStyle, settings.cursorSize, settings.cursorTrailIntensity, mounted, theme])

  if (!settings.cursorEffectsEnabled || !mounted) return null

  const cursorStyle = settings.cursorStyle || "glow"
  const baseSize = settings.cursorSize === "small" ? 0.75 : settings.cursorSize === "large" ? 1.4 : 1

  const getSizes = () => {
    switch (cursorStyle) {
      case "minimal":
        return { ring: Math.round(20 * baseSize), dot: 5, trail: 0 }
      case "dot":
        return { ring: Math.round(22 * baseSize), dot: 5, trail: 0 }
      case "trail":
        return { ring: Math.round(28 * baseSize), dot: Math.round(6 * baseSize), trail: Math.round(160 * baseSize) }
      case "neon":
        return { ring: Math.round(48 * baseSize), dot: Math.round(10 * baseSize), trail: Math.round(110 * baseSize) }
      case "energy":
        return { ring: Math.round(44 * baseSize), dot: Math.round(10 * baseSize), trail: Math.round(120 * baseSize) }
      case "retro":
        return { ring: Math.round(28 * baseSize), dot: Math.round(5 * baseSize), trail: 0 }
      case "cyber":
        return { ring: Math.round(34 * baseSize), dot: Math.round(7 * baseSize), trail: Math.round(100 * baseSize) }
      case "ring":
        return { ring: Math.round(38 * baseSize), dot: 0, trail: 0 }
      case "gaming":
        return { ring: Math.round(30 * baseSize), dot: Math.round(2 * baseSize), trail: 0 }
      case "crosshair":
        return { ring: Math.round(28 * baseSize), dot: Math.round(12 * baseSize), trail: 0 }
      case "galaxy":
        return { ring: Math.round(36 * baseSize), dot: Math.round(7 * baseSize), trail: Math.round(130 * baseSize) }
      default: // glow
        return { ring: Math.round(32 * baseSize), dot: Math.round(6 * baseSize), trail: Math.round(100 * baseSize) }
    }
  }

  const sizes = getSizes()

  return (
    <>
      <div
        ref={trailRef}
        className="cursor-trail"
        style={{ width: sizes.trail || 0, height: sizes.trail || 0 }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{ width: sizes.ring, height: sizes.ring }}
      />
      {sizes.dot > 0 && (
        <div
          ref={dotRef}
          className="cursor-dot"
          style={{ width: sizes.dot, height: sizes.dot }}
        />
      )}
    </>
  )
}
