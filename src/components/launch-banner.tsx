import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Rocket, X, Gamepad2, Zap } from "lucide-react"

const LAUNCH_DATE = new Date("2027-01-01T00:00:00Z")

function getTimeLeft() {
  const diff = Math.max(0, LAUNCH_DATE.getTime() - Date.now())
  return {
    d: Math.floor(diff / (1000 * 60 * 60 * 24)),
    h: Math.floor((diff / (1000 * 60 * 60)) % 24),
    m: Math.floor((diff / (1000 * 60)) % 60),
    s: Math.floor((diff / 1000) % 60),
  }
}

function Unit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0")
  return (
    <div className="flex flex-col items-center">
      <div
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center relative overflow-hidden"
        style={{
          background: "oklch(1 0 0 / 6%)",
          border: "1px solid oklch(1 0 0 / 15%)",
          boxShadow: "0 0 20px oklch(0.52 0.28 295 / 20%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 20%), transparent)" }}
        />
        <span
          className="relative text-2xl sm:text-3xl font-black tabular-nums text-white"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          {padded}
        </span>
      </div>
      <span className="mt-1.5 text-[10px] tracking-[0.2em] uppercase text-white/50">{label}</span>
    </div>
  )
}

export function LaunchBanner() {
  const [visible, setVisible] = useState(false)
  const [time, setTime] = useState(getTimeLeft)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    // Show once per session (not localStorage so it shows each visit)
    const shown = sessionStorage.getItem("launch-banner-shown")
    if (!shown) {
      const timer = setTimeout(() => setVisible(true), 600)
      return () => clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!visible) return
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [visible])

  const close = () => {
    setClosing(true)
    sessionStorage.setItem("launch-banner-shown", "1")
    setTimeout(() => setVisible(false), 400)
  }

  const enter = () => {
    close()
    document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{
        background: "oklch(0.06 0.02 265 / 92%)",
        backdropFilter: "blur(20px)",
        animation: closing ? "fadeOut 0.4s ease forwards" : "fadeIn 0.5s ease forwards",
      }}
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 animate-float"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295), transparent)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 animate-float-reverse"
          style={{ background: "radial-gradient(circle, oklch(0.58 0.22 258), transparent)" }}
        />
      </div>

      <div className="relative w-full max-w-lg text-center">
        {/* Close button */}
        <button
          onClick={close}
          className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors"
          style={{ background: "oklch(1 0 0 / 10%)", border: "1px solid oklch(1 0 0 / 15%)" }}
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center animate-pulse-glow-purple"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
          >
            <Gamepad2 className="size-7 text-white" />
          </div>
          <span
            className="text-3xl font-black tracking-widest gradient-text-purple"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            GAMEVERSE
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-white font-black mb-2" style={{ fontFamily: "Orbitron, sans-serif", fontSize: "clamp(1.4rem, 4vw, 2rem)" }}>
          Launching January 1, 2027
        </h2>
        <p className="text-white/60 text-sm mb-8">
          The future of browser gaming is almost here. Join 5,000 founding members.
        </p>

        {/* Countdown */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 mb-8">
          <Unit value={time.d} label="Days" />
          <span className="text-white/30 text-2xl font-black mb-5">:</span>
          <Unit value={time.h} label="Hours" />
          <span className="text-white/30 text-2xl font-black mb-5">:</span>
          <Unit value={time.m} label="Min" />
          <span className="text-white/30 text-2xl font-black mb-5">:</span>
          <Unit value={time.s} label="Sec" />
        </div>

        {/* Benefits row */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {["100+ Games", "AI Assistant", "Communities", "Leaderboards"].map((f) => (
            <div
              key={f}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full text-white/70"
              style={{ background: "oklch(1 0 0 / 6%)", border: "1px solid oklch(1 0 0 / 12%)" }}
            >
              <Zap className="size-3 text-neon-purple" />
              {f}
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            size="lg"
            className="gap-2 font-semibold px-8 h-12 animate-pulse-glow-purple"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
            onClick={enter}
          >
            <Rocket className="size-5" />
            Join the Waitlist
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="font-semibold px-8 h-12 text-white/60 hover:text-white"
            onClick={close}
          >
            Explore the Site
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }
        @keyframes fadeOut { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(0.97); } }
      `}</style>
    </div>
  )
}
