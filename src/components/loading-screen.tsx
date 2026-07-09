import { useState, useEffect } from "react"
import { Gamepad2, Loader2 } from "lucide-react"

const TIPS = [
  "Practice makes perfect — try the daily challenges!",
  "Join communities to find gamers who share your interests.",
  "Enable Achievements to track your gaming milestones.",
  "Use the AI Assistant for personalized game recommendations.",
  "Check leaderboards to see how you rank globally.",
  "Customize your profile with unique borders and badges.",
  "Daily logins reward you with bonus XP.",
  "Found a bug? Report it through the Feedback portal.",
  "The Founder badge is exclusive to early supporters.",
  "Browser games mean instant play — no downloads needed.",
]

const QUOTES = [
  "The future of browser gaming is almost here.",
  "Every click brings us closer to launch.",
  "Great games are built by great communities.",
  "Loading your next adventure...",
  "The universe is preparing for your arrival.",
]

function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function LoadingScreen() {
  const [tip] = useState(getRandomItem(TIPS))
  const [quote] = useState(getRandomItem(QUOTES))
  const [progress, setProgress] = useState(0)
  const [dots, setDots] = useState("")

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((p) => Math.min(100, p + Math.random() * 15 + 5))
    }, 150)

    const dotsInterval = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "" : d + "."))
    }, 400)

    return () => {
      clearInterval(progressInterval)
      clearInterval(dotsInterval)
    }
  }, [])

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{
        background: "linear-gradient(135deg, oklch(0.08 0.02 265), oklch(0.06 0.02 260))",
      }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295 / 15%), transparent)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl animate-pulse"
          style={{
            background: "radial-gradient(circle, oklch(0.58 0.22 258 / 12%), transparent)",
            animationDelay: "1s",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-md">
        {/* Logo */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{
            background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
            boxShadow: "0 0 60px oklch(0.52 0.28 295 / 50%)",
          }}
        >
          <Gamepad2 className="size-10 text-white" />
        </div>

        {/* Title */}
        <h1
          className="text-2xl font-black text-white mb-2"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          GAMEVERSE
        </h1>

        {/* Loading text */}
        <p className="text-white/50 text-sm mb-4">
          Loading{dots}
        </p>

        {/* Progress bar */}
        <div
          className="h-1.5 rounded-full overflow-hidden mb-4"
          style={{ background: "oklch(1 0 0 / 10%)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, oklch(0.52 0.28 295), oklch(0.58 0.22 258))",
              boxShadow: "0 0 12px oklch(0.52 0.28 295 / 60%)",
            }}
          />
        </div>

        {/* Tip */}
        <div
          className="rounded-xl p-4 mb-4"
          style={{
            background: "oklch(1 0 0 / 5%)",
            border: "1px solid oklch(1 0 0 / 10%)",
          }}
        >
          <p className="text-[11px] text-white/40 uppercase tracking-wider mb-1">Gaming Tip</p>
          <p className="text-xs text-white/70">{tip}</p>
        </div>

        {/* Quote */}
        <p className="text-white/30 text-xs italic">{quote}</p>
      </div>
    </div>
  )
}

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-4">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
        }}
      >
        <Loader2 className="size-5 text-white animate-spin" />
      </div>
    </div>
  )
}
