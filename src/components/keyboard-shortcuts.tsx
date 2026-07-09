import { useEffect, useState } from "react"
import {
  Keyboard,
  X,
  Home,
  Search,
  Settings,
  Moon,
  HelpCircle,
  ArrowUp,
  ArrowDown,
} from "lucide-react"

const SHORTCUTS = [
  {
    category: "Navigation",
    items: [
      { keys: ["Home"], label: "Go to homepage", icon: Home },
      { keys: ["G", "H"], label: "Go to Hero section", icon: ArrowUp },
      { keys: ["G", "F"], label: "Go to Features", icon: ArrowDown },
      { keys: ["G", "R"], label: "Go to Roadmap", icon: ArrowDown },
      { keys: ["G", "Q"], label: "Go to FAQ", icon: ArrowDown },
    ],
  },
  {
    category: "Actions",
    items: [
      { keys: ["?"], label: "Open keyboard shortcuts", icon: HelpCircle },
      { keys: ["/"], label: "Focus search", icon: Search },
      { keys: ["S"], label: "Open settings", icon: Settings },
      { keys: ["T"], label: "Toggle theme", icon: Moon },
    ],
  },
  {
    category: "General",
    items: [
      { keys: ["Esc"], label: "Close dialogs / modals", icon: X },
      { keys: ["⌘/Ctrl", "K"], label: "Focus search", icon: Search },
    ],
  },
]

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      className="inline-flex items-center justify-center min-w-6 px-2 py-1 rounded-lg text-xs font-mono font-semibold"
      style={{
        background: "oklch(1 0 0 / 10%)",
        border: "1px solid oklch(1 0 0 / 15%)",
        color: "oklch(1 0 0 / 70%)",
        boxShadow: "0 2px 0 oklch(1 0 0 / 10%)",
      }}
    >
      {children}
    </kbd>
  )
}

export function KeyboardShortcutsModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 90%)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl overflow-hidden"
        style={{
          background: "oklch(0.07 0.025 265)",
          border: "1px solid oklch(0.52 0.28 295 / 40%)",
          boxShadow: "0 0 60px oklch(0.52 0.28 295 / 20%)",
        }}
      >
        {/* Header */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{
            borderColor: "oklch(1 0 0 / 10%)",
            background: "oklch(0.52 0.28 295 / 8%)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <Keyboard className="size-5 text-neon-purple" />
            <h3
              className="text-base font-bold text-white"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Keyboard Shortcuts
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="size-4 text-white/50" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {SHORTCUTS.map((section) => (
            <div key={section.category}>
              <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">
                {section.category}
              </h4>
              <div className="space-y-2">
                {section.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.keys.join("+")}
                      className="flex items-center justify-between py-2 px-3 rounded-lg"
                      style={{ background: "oklch(1 0 0 / 3%)" }}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="size-4 text-white/40" />
                        <span className="text-sm text-white/70">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {item.keys.map((key, i) => (
                          <span key={`${key}-${i}`} className="flex items-center gap-1">
                            <Key>{key}</Key>
                            {i < item.keys.length - 1 && (
                              <span className="text-white/30 text-xs">+</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-3 border-t text-center"
          style={{ borderColor: "oklch(1 0 0 / 10%)" }}
        >
          <p className="text-xs text-white/30">
            Press <Key>?</Key> to toggle this panel at any time
          </p>
        </div>
      </div>
    </div>
  )
}

export function useKeyboardShortcuts() {
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [lastKey, setLastKey] = useState("")
  const [lastKeyTime, setLastKeyTime] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in input fields
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return
      }

      const key = e.key.toLowerCase()
      const now = Date.now()
      const isSequential = now - lastKeyTime < 500

      // Handle shortcuts
      if (key === "?" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        setShowShortcuts((s) => !s)
        return
      }

      if (key === "escape") {
        setShowShortcuts(false)
        return
      }

      // Two-key sequences (g + h, g + f, etc.)
      if (isSequential && lastKey === "g") {
        switch (key) {
          case "h":
            window.scrollTo({ top: 0, behavior: "smooth" })
            break
          case "f":
            document
              .getElementById("features")
              ?.scrollIntoView({ behavior: "smooth" })
            break
          case "r":
            document
              .getElementById("roadmap")
              ?.scrollIntoView({ behavior: "smooth" })
            break
          case "q":
            document
              .getElementById("faq")
              ?.scrollIntoView({ behavior: "smooth" })
            break
        }
        setLastKey("")
        return
      }

      // Single-key shortcuts
      if (!e.ctrlKey && !e.metaKey) {
        switch (key) {
          case "s":
            e.preventDefault()
            // Trigger settings open - dispatch custom event
            window.dispatchEvent(
              new CustomEvent("gameverse:open-settings")
            )
            break
        }
      }

      // Update last key for sequences
      setLastKey(key)
      setLastKeyTime(now)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [lastKey, lastKeyTime])

  return { showShortcuts, setShowShortcuts }
}
