import { useEffect } from "react"

// Skip link for keyboard users
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
      style={{
        background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
        color: "white",
      }}
    >
      Skip to main content
    </a>
  )
}

// Reduce motion preference handler
export function useReducedMotion() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const handleChange = () => {
      if (mediaQuery.matches) {
        document.documentElement.classList.add("reduce-motion")
        document.documentElement.style.setProperty("--animation-duration", "0s")
      } else {
        document.documentElement.classList.remove("reduce-motion")
        document.documentElement.style.removeProperty("--animation-duration")
      }
    }

    handleChange()
    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [])
}

// Focus trap for modals
export function useFocusTrap(active: boolean, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!active || !ref.current) return

    const element = ref.current
    const focusableElements = element.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement?.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement?.focus()
        }
      }
    }

    element.addEventListener("keydown", handleKeyDown)
    firstElement?.focus()

    return () => {
      element.removeEventListener("keydown", handleKeyDown)
    }
  }, [active, ref])
}

// High contrast mode detection
export function useHighContrast() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-contrast: more)")

    const handleChange = () => {
      if (mediaQuery.matches) {
        document.documentElement.classList.add("high-contrast")
      } else {
        document.documentElement.classList.remove("high-contrast")
      }
    }

    handleChange()
    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [])
}

// Announce to screen readers
export function announce(message: string, priority: "polite" | "assertive" = "polite") {
  const announcer = document.createElement("div")
  announcer.setAttribute("role", "status")
  announcer.setAttribute("aria-live", priority)
  announcer.setAttribute("aria-atomic", "true")
  announcer.className = "sr-only"
  announcer.textContent = message

  document.body.appendChild(announcer)

  setTimeout(() => {
    document.body.removeChild(announcer)
  }, 1000)
}

// Accessibility wrapper component
export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  useReducedMotion()
  useHighContrast()

  useEffect(() => {
    // Add landmark roles
    const header = document.querySelector("header")
    const main = document.querySelector("main")
    const footer = document.querySelector("footer")
    const nav = document.querySelector("nav")

    if (header) header.setAttribute("role", "banner")
    if (main) main.setAttribute("role", "main")
    if (footer) footer.setAttribute("role", "contentinfo")
    if (nav) nav.setAttribute("role", "navigation")
  }, [])

  return <>{children}</>
}
