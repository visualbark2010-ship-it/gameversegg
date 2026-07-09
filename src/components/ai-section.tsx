import { useEffect, useRef, useState } from "react"
import { Bot, Sparkles, TrendingUp, Users, Gamepad2, Target, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const MESSAGES = [
  { text: "Based on your recent matches, I recommend ", highlight: "Neon Blitz.", icon: Gamepad2 },
  { text: "Your accuracy improved by ", highlight: "12% this week.", icon: TrendingUp },
  { text: "Looking for puzzle games? Try ", highlight: "Pixel Puzzler.", icon: Target },
  { text: "Your friend just beat your high score in ", highlight: "Tower Rush!", icon: Users },
  { text: "You've unlocked a new badge: ", highlight: "Speed Runner.", icon: Zap },
  { text: "A new community matches your playstyle: ", highlight: "Arcade Legends.", icon: Users },
]

const CAPABILITIES = [
  { icon: Gamepad2, label: "Game Recommendations", desc: "Personalized suggestions based on your playstyle and history" },
  { icon: TrendingUp, label: "Performance Insights", desc: "Track your progress and get tips to level up faster" },
  { icon: Bot, label: "AI Bio Generator", desc: "Create a standout gamer profile bio in seconds" },
  { icon: Sparkles, label: "Game Creation Ideas", desc: "Describe your dream game and get a concept blueprint" },
  { icon: Users, label: "Community Matching", desc: "Find the clubs and communities that fit your vibe" },
  { icon: Target, label: "Challenge Suggestions", desc: "Daily personalized challenges to sharpen your skills" },
]

function TypewriterMessage() {
  const [msgIdx, setMsgIdx] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [phase, setPhase] = useState<"typing" | "highlight" | "pause">("typing")
  const [highlightShown, setHighlightShown] = useState("")
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const msg = MESSAGES[msgIdx]

    if (phase === "typing") {
      let i = 0
      setDisplayed("")
      setHighlightShown("")
      intervalRef.current = setInterval(() => {
        i++
        setDisplayed(msg.text.slice(0, i))
        if (i >= msg.text.length) {
          clearInterval(intervalRef.current!)
          setPhase("highlight")
        }
      }, 40)
    } else if (phase === "highlight") {
      let i = 0
      intervalRef.current = setInterval(() => {
        i++
        setHighlightShown(msg.highlight.slice(0, i))
        if (i >= msg.highlight.length) {
          clearInterval(intervalRef.current!)
          setPhase("pause")
        }
      }, 50)
    } else {
      intervalRef.current = setInterval(() => {
        clearInterval(intervalRef.current!)
        setMsgIdx((prev) => (prev + 1) % MESSAGES.length)
        setPhase("typing")
      }, 2200)
    }

    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [msgIdx, phase])

  const msg = MESSAGES[msgIdx]
  const Icon = msg.icon

  return (
    <div
      className="rounded-2xl p-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, oklch(0.69 0.15 210 / 10%), oklch(0.52 0.28 295 / 8%))",
        border: "1px solid oklch(0.69 0.15 210 / 30%)",
        boxShadow: "0 0 40px oklch(0.69 0.15 210 / 12%)",
      }}
    >
      {/* Scan line effect */}
      <div
        className="absolute inset-x-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, oklch(0.69 0.15 210 / 40%), transparent)",
          animation: "scanLine 3s linear infinite",
          top: "var(--scan-y, 0%)",
        }}
      />

      {/* AI avatar */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center relative"
          style={{
            background: "linear-gradient(135deg, oklch(0.69 0.15 210 / 30%), oklch(0.52 0.28 295 / 20%))",
            border: "1px solid oklch(0.69 0.15 210 / 50%)",
          }}
        >
          <Bot className="size-5 text-neon-cyan" />
          <span
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style={{ background: "oklch(0.72 0.18 155)", boxShadow: "0 0 6px oklch(0.72 0.18 155)" }}
          />
        </div>
        <div>
          <p className="text-sm font-bold text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>GameVerse AI</p>
          <p className="text-xs text-neon-cyan flex items-center gap-1"><Sparkles className="size-3" /> Always learning</p>
        </div>

        <div className="ml-auto flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: "oklch(0.69 0.15 210)",
                animation: `bounce 1.2s ${i * 0.2}s ease-in-out infinite`,
                boxShadow: "0 0 4px oklch(0.69 0.15 210)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Message bubble */}
      <div
        className="rounded-xl p-4 mb-4 min-h-[64px] flex items-start gap-3"
        style={{ background: "oklch(0.69 0.15 210 / 8%)", border: "1px solid oklch(0.69 0.15 210 / 20%)" }}
      >
        <Icon className="size-4 text-neon-cyan shrink-0 mt-0.5" />
        <p className="text-sm text-foreground leading-relaxed">
          {displayed}
          <span style={{ color: "oklch(0.69 0.15 210)", fontWeight: 600 }}>{highlightShown}</span>
          {phase !== "pause" && (
            <span
              className="inline-block w-0.5 h-4 ml-0.5 align-middle"
              style={{ background: "oklch(0.69 0.15 210)", animation: "blink 0.7s step-start infinite" }}
            />
          )}
        </p>
      </div>

      {/* Message dots */}
      <div className="flex gap-1.5 justify-center">
        {MESSAGES.map((_, i) => (
          <div
            key={i}
            className="h-1 rounded-full transition-all duration-300"
            style={{
              width: i === msgIdx ? "20px" : "6px",
              background: i === msgIdx ? "oklch(0.69 0.15 210)" : "oklch(1 0 0 / 20%)",
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes scanLine { 0% { top: 0%; } 100% { top: 100%; } }
      `}</style>
    </div>
  )
}

export function AISection() {
  return (
    <section id="ai" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{
              background: "oklch(0.69 0.15 210 / 12%)",
              border: "1px solid oklch(0.69 0.15 210 / 30%)",
              color: "oklch(0.69 0.15 210)",
            }}
          >
            <Bot className="size-4" />
            Powered by AI
          </div>
          <h2 className="section-title mb-3" style={{ color: "oklch(0.69 0.15 210)" }}>
            Meet Your AI Gaming Companion
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            GameVerse AI learns from your playstyle to give smarter recommendations, deeper insights, and tools that help you game better.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: live typewriter card */}
          <div>
            <TypewriterMessage />
          </div>

          {/* Right: capabilities grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon
              return (
                <div
                  key={cap.label}
                  className="flex gap-3 p-4 rounded-xl glass-zoom-card"
                  style={{
                    background: "var(--glass-surface)",
                    border: "1px solid var(--glass-border-color)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 feature-icon"
                    style={{ background: "oklch(0.69 0.15 210 / 15%)", border: "1px solid oklch(0.69 0.15 210 / 30%)" }}
                  >
                    <Icon className="size-4 text-neon-cyan" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{cap.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{cap.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="text-center mt-10">
          <Button
            size="lg"
            className="gap-2 font-semibold px-8 h-12"
            style={{
              background: "linear-gradient(135deg, oklch(0.69 0.15 210), oklch(0.52 0.28 295))",
              boxShadow: "0 0 30px oklch(0.69 0.15 210 / 30%)",
            }}
            onClick={() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Bot className="size-5" />
            Get AI Early Access
          </Button>
        </div>
      </div>
    </section>
  )
}
