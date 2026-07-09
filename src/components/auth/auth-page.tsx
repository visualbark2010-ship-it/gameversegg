import { useState, useEffect } from "react"
import { Gamepad2, Mail, Lock, User, Eye, EyeOff, X, MessageCircle, Loader2, ArrowLeft, Trophy, Zap, Star, Shield, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"

type Mode = "login" | "signup" | "forgot-password"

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

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

// Animated game mockup for the left panel
function GameMockup() {
  const [xp, setXp] = useState(62)

  useEffect(() => {
    const id = setInterval(() => {
      setXp(prev => prev >= 100 ? 0 : prev + 1)
    }, 80)
    return () => clearInterval(id)
  }, [])

  const games = [
    { name: "Neon Blitz", emoji: "⚡", color: "oklch(0.55 0.28 280)", rating: 4.8 },
    { name: "Pixel Racer", emoji: "🏎️", color: "oklch(0.6 0.22 150)", rating: 4.6 },
    { name: "Tower Rush", emoji: "🏰", color: "oklch(0.6 0.22 50)", rating: 4.7 },
    { name: "Chess Arena", emoji: "♟️", color: "oklch(0.62 0.18 30)", rating: 4.9 },
  ]

  return (
    <div
      className="relative w-full max-w-sm rounded-2xl overflow-hidden"
      style={{
        background: "oklch(0.1 0.03 270)",
        border: "1px solid oklch(1 0 0 / 12%)",
        boxShadow: "0 0 80px oklch(0.52 0.28 295 / 20%), 0 40px 80px oklch(0 0 0 / 50%)",
      }}
    >
      {/* Titlebar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "oklch(1 0 0 / 8%)", background: "oklch(0.08 0.02 270)" }}>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "oklch(0.62 0.22 25)" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "oklch(0.78 0.18 65)" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "oklch(0.72 0.18 155)" }} />
        </div>
        <div className="flex-1 text-center">
          <span className="text-[10px] text-white/30 font-medium">gameverse.gg</span>
        </div>
        <div className="w-2 h-2 rounded-full" style={{ background: "oklch(0.72 0.18 155)", boxShadow: "0 0 6px oklch(0.72 0.18 155)" }} />
      </div>

      <div className="p-4 space-y-3">
        {/* Player card */}
        <div
          className="rounded-xl p-3 flex items-center gap-3"
          style={{ background: "oklch(0.52 0.28 295 / 10%)", border: "1px solid oklch(0.52 0.28 295 / 20%)" }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-base font-black shrink-0"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))", boxShadow: "0 0 12px oklch(0.52 0.28 295 / 50%)" }}
          >
            GX
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1.5">
              <div>
                <p className="text-white text-xs font-bold">GamerX_Pro</p>
                <p className="text-white/40 text-[10px]">⭐ Level 42 · 8,240 XP</p>
              </div>
              <span
                className="text-[9px] font-black px-1.5 py-0.5 rounded"
                style={{ background: "oklch(0.78 0.18 65 / 20%)", color: "oklch(0.78 0.18 65)", border: "1px solid oklch(0.78 0.18 65 / 30%)" }}
              >
                FOUNDER
              </span>
            </div>
            {/* XP bar */}
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "oklch(1 0 0 / 10%)" }}>
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{
                  width: `${xp}%`,
                  background: "linear-gradient(90deg, oklch(0.52 0.28 295), oklch(0.58 0.22 258))",
                  boxShadow: "0 0 6px oklch(0.52 0.28 295 / 60%)",
                }}
              />
            </div>
            <p className="text-white/25 text-[9px] mt-0.5">XP {xp * 100} / 10,000</p>
          </div>
        </div>

        {/* Featured game */}
        <div>
          <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest mb-2">Featured Game</p>
          <div
            className="rounded-xl p-3 flex items-center gap-3"
            style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid oklch(1 0 0 / 8%)" }}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
              style={{ background: "oklch(0.52 0.28 295 / 20%)" }}
            >
              ⚡
            </div>
            <div className="flex-1">
              <p className="text-white text-xs font-semibold">Neon Blitz</p>
              <div className="flex items-center gap-1 mt-0.5">
                {[1,2,3,4].map(i => <span key={i} className="text-[8px]" style={{ color: "oklch(0.78 0.18 65)" }}>★</span>)}
                <span className="text-white/30 text-[9px]">2.4k players</span>
              </div>
            </div>
            <div
              className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-white"
              style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
            >
              Play
            </div>
          </div>
        </div>

        {/* Game grid */}
        <div className="grid grid-cols-4 gap-2">
          {games.map((g) => (
            <div
              key={g.name}
              className="aspect-square rounded-xl flex items-center justify-center text-xl"
              style={{ background: `${g.color.replace(")", " / 15%)")}`, border: `1px solid ${g.color.replace(")", " / 25%)")}` }}
            >
              {g.emoji}
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-between pt-1 pb-1 border-t" style={{ borderColor: "oklch(1 0 0 / 6%)" }}>
          {[
            { icon: "S", name: "SpeedRun_King", color: "oklch(0.65 0.25 320)" },
            { icon: "N", name: "NitroAce", color: "oklch(0.58 0.22 258)" },
            { icon: "B", name: "BladeX", color: "oklch(0.72 0.18 155)" },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-1.5">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black text-white"
                style={{ background: p.color }}
              >
                {p.icon}
              </div>
              <span className="text-white/40 text-[9px] hidden sm:block">{p.name}</span>
            </div>
          ))}
          <span className="text-[9px]" style={{ color: "oklch(0.72 0.18 155)" }}>+1.2k online</span>
        </div>
      </div>
    </div>
  )
}

function SocialButton({ provider, icon: Icon, label, onClick, loading }: {
  provider: string
  icon: React.ElementType
  label: string
  onClick: () => void
  loading?: boolean
}) {
  const styles: Record<string, { bg: string; border: string; hoverBg: string }> = {
    google: { bg: "oklch(1 0 0 / 8%)", border: "oklch(1 0 0 / 15%)", hoverBg: "oklch(1 0 0 / 14%)" },
    discord: { bg: "oklch(0.58 0.22 265 / 18%)", border: "oklch(0.58 0.22 265 / 35%)", hoverBg: "oklch(0.58 0.22 265 / 28%)" },
    github: { bg: "oklch(0.3 0.02 265 / 25%)", border: "oklch(0.5 0.02 265 / 30%)", hoverBg: "oklch(0.3 0.02 265 / 40%)" },
  }
  const s = styles[provider] || styles.google

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex-1 h-11 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all duration-200 backdrop-blur-sm disabled:opacity-60"
      style={{ background: s.bg, border: `1px solid ${s.border}`, color: "white" }}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : <Icon className="size-4" />}
      <span className="hidden sm:block">{label}</span>
    </button>
  )
}

export function AuthPage({ onClose }: { onClose?: () => void }) {
  const { signIn, signUp } = useAuth()
  const [mode, setMode] = useState<Mode>("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [resetSent, setResetSent] = useState(false)
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    if (mode === "signup") {
      if (password.length < 6) {
        setError("Password must be at least 6 characters")
        setLoading(false)
        return
      }
      const { error } = await signUp(email, password)
      if (error) setError(error)
      else setSuccess(true)
    } else if (mode === "login") {
      const { error } = await signIn(email, password)
      if (error) setError("Invalid email or password")
    } else if (mode === "forgot-password") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin })
      if (error) setError(error.message)
      else setResetSent(true)
    }
    setLoading(false)
  }

  const handleSocialSignIn = async (provider: "google" | "discord" | "github") => {
    setSocialLoading(provider)
    setError(null)
    const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: window.location.origin } })
    if (error) { setError(error.message); setSocialLoading(null) }
  }

  const successOrReset = success || resetSent

  return (
    <div
      className="fixed inset-0 z-[200] flex overflow-hidden"
      style={{ background: "oklch(0.06 0.025 265)" }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full opacity-15 blur-3xl animate-float"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295), transparent 70%)" }} />
        <div className="absolute -bottom-60 -right-40 w-[600px] h-[600px] rounded-full opacity-12 blur-3xl animate-float-reverse"
          style={{ background: "radial-gradient(circle, oklch(0.58 0.22 258), transparent 70%)" }} />
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full opacity-8 blur-3xl animate-float-slow"
          style={{ background: "radial-gradient(circle, oklch(0.69 0.15 210), transparent 70%)" }} />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(oklch(1 0 0 / 30%) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 30%) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Close button */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-30 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: "oklch(1 0 0 / 10%)", border: "1px solid oklch(1 0 0 / 15%)", color: "oklch(1 0 0 / 60%)" }}
        >
          <X className="size-4" />
        </button>
      )}

      {/* ── LEFT PANEL ─────────────────────────────────────────── */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden">
        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center animate-pulse-glow-purple"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
          >
            <Gamepad2 className="size-6 text-white" />
          </div>
          <span className="text-lg font-black text-white tracking-wider" style={{ fontFamily: "Orbitron, sans-serif" }}>
            GAMEVERSE
          </span>
        </div>

        {/* Main content */}
        <div className="relative z-10 space-y-8">
          {/* Heading */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-semibold"
              style={{ background: "oklch(0.52 0.28 295 / 15%)", border: "1px solid oklch(0.52 0.28 295 / 30%)", color: "oklch(0.72 0.22 295)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "oklch(0.72 0.18 155)" }} />
              Pre-launch Access
            </div>
            <h1
              className="text-5xl font-black text-white leading-[1.1] mb-4"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Your Gaming
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, oklch(0.52 0.28 295), oklch(0.69 0.15 210), oklch(0.65 0.25 320))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Universe Awaits
              </span>
            </h1>
            <p className="text-white/50 text-base leading-relaxed max-w-xs">
              Play 100+ browser games, earn XP, unlock achievements, and compete on global leaderboards.
            </p>
          </div>

          {/* Feature icons */}
          <div className="grid grid-cols-2 gap-3 max-w-xs">
            {[
              { icon: Zap, label: "XP & Levelling", color: "oklch(0.52 0.28 295)" },
              { icon: Trophy, label: "Achievements", color: "oklch(0.78 0.18 65)" },
              { icon: Star, label: "Daily Rewards", color: "oklch(0.65 0.25 320)" },
              { icon: Shield, label: "Founder Badge", color: "oklch(0.72 0.18 155)" },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl"
                style={{ background: `${color.replace(")", " / 8%)")}`, border: `1px solid ${color.replace(")", " / 20%)")}` }}
              >
                <Icon className="size-4 shrink-0" style={{ color }} />
                <span className="text-xs font-medium text-white/70">{label}</span>
              </div>
            ))}
          </div>

          {/* Game mockup */}
          <GameMockup />
        </div>

        {/* Bottom stats */}
        <div className="relative z-10 flex items-center gap-6">
          {[
            { value: "5K+", label: "Founders" },
            { value: "100+", label: "Games" },
            { value: "Jan 2027", label: "Launch" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="text-lg font-black text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>{value}</p>
              <p className="text-xs text-white/40">{label}</p>
            </div>
          ))}
          <div className="ml-auto">
            <p className="text-xs text-white/30 mb-1">Launching in</p>
            <div className="flex items-center gap-1 font-black text-white text-sm" style={{ fontFamily: "Orbitron, sans-serif" }}>
              <span style={{ color: "oklch(0.52 0.28 295)" }}>{time.d}D</span>
              <span className="text-white/20">:</span>
              <span style={{ color: "oklch(0.58 0.22 258)" }}>{String(time.h).padStart(2, "0")}H</span>
              <span className="text-white/20">:</span>
              <span style={{ color: "oklch(0.69 0.15 210)" }}>{String(time.m).padStart(2, "0")}M</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical divider */}
      <div
        className="hidden lg:block w-px self-stretch my-8"
        style={{ background: "linear-gradient(to bottom, transparent, oklch(1 0 0 / 10%), oklch(0.52 0.28 295 / 20%), oklch(1 0 0 / 10%), transparent)" }}
      />

      {/* ── RIGHT PANEL ────────────────────────────────────────── */}
      <div className="flex-1 lg:max-w-[460px] flex flex-col items-center justify-center p-6 sm:p-10 relative">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
          >
            <Gamepad2 className="size-5 text-white" />
          </div>
          <span className="text-lg font-black text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>GAMEVERSE</span>
        </div>

        {successOrReset ? (
          /* ── Success / Reset Sent ── */
          <div
            className="w-full max-w-sm p-8 rounded-3xl text-center backdrop-blur-xl relative overflow-hidden"
            style={{
              background: "oklch(1 0 0 / 5%)",
              border: "1px solid oklch(1 0 0 / 10%)",
              boxShadow: "0 0 80px oklch(0.52 0.28 295 / 12%)",
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
              style={{
                background: success
                  ? "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))"
                  : "linear-gradient(135deg, oklch(0.58 0.22 258), oklch(0.45 0.18 248))",
                boxShadow: "0 0 40px oklch(0.52 0.28 295 / 40%)",
              }}
            >
              {success ? <Gamepad2 className="size-8 text-white" /> : <Mail className="size-8 text-white" />}
            </div>
            <h2 className="text-xl font-black text-white mb-3" style={{ fontFamily: "Orbitron, sans-serif" }}>
              {success ? "Account Created!" : "Check Your Email"}
            </h2>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              {success
                ? "Check your email for a confirmation link, then sign in to start your GameVerse journey."
                : `We've sent a password reset link to ${email}`}
            </p>
            <Button
              onClick={() => { setMode("login"); setSuccess(false); setResetSent(false) }}
              className="gap-2 h-11 w-full font-semibold rounded-xl"
              style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
            >
              {success ? "Sign In Now" : "Back to Sign In"}
              <ChevronRight className="size-4" />
            </Button>
          </div>
        ) : (
          /* ── Auth Form Card ── */
          <div
            className="w-full max-w-sm relative"
            style={{ filter: "drop-shadow(0 0 60px oklch(0.52 0.28 295 / 12%))" }}
          >
            {/* Glow border effect */}
            <div
              className="absolute -inset-px rounded-3xl pointer-events-none"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 30%), oklch(1 0 0 / 5%), oklch(0.58 0.22 258 / 20%))",
                borderRadius: "1.5rem",
              }}
            />
            <div
              className="relative p-8 rounded-3xl backdrop-blur-xl overflow-hidden"
              style={{
                background: "oklch(0.1 0.02 270 / 80%)",
                border: "1px solid oklch(1 0 0 / 10%)",
              }}
            >
              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at top right, oklch(0.52 0.28 295 / 10%), transparent 70%)",
                }}
              />

              {/* Header */}
              <div className="mb-6">
                <h2 className="text-2xl font-black text-white mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>
                  {mode === "login" ? "Welcome Back" : mode === "signup" ? "Create Account" : "Reset Password"}
                </h2>
                <p className="text-white/40 text-sm">
                  {mode === "login"
                    ? "Sign in to your GameVerse account"
                    : mode === "signup"
                      ? "Join thousands of gamers on GameVerse"
                      : "Enter your email to reset your password"}
                </p>
              </div>

              {/* Social sign in */}
              {mode !== "forgot-password" && (
                <>
                  <div className="flex gap-2 mb-5">
                    <SocialButton provider="google" icon={GoogleIcon} label="Google" onClick={() => handleSocialSignIn("google")} loading={socialLoading === "google"} />
                    <SocialButton provider="discord" icon={MessageCircle} label="Discord" onClick={() => handleSocialSignIn("discord")} loading={socialLoading === "discord"} />
                    <SocialButton provider="github" icon={GitHubIcon} label="GitHub" onClick={() => handleSocialSignIn("github")} loading={socialLoading === "github"} />
                  </div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex-1 h-px" style={{ background: "oklch(1 0 0 / 8%)" }} />
                    <span className="text-[11px] text-white/25 font-medium">or continue with email</span>
                    <div className="flex-1 h-px" style={{ background: "oklch(1 0 0 / 8%)" }} />
                  </div>
                </>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email */}
                <div className="space-y-1.5">
                  <Label htmlFor="auth-email" className="text-xs font-semibold text-white/50 uppercase tracking-wider">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-white/25" />
                    <Input
                      id="auth-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      className="pl-10 h-12 rounded-xl text-white placeholder:text-white/20 text-sm"
                      style={{
                        background: "oklch(1 0 0 / 5%)",
                        border: "1px solid oklch(1 0 0 / 10%)",
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                {/* Password */}
                {mode !== "forgot-password" && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auth-password" className="text-xs font-semibold text-white/50 uppercase tracking-wider">Password</Label>
                      {mode === "login" && (
                        <button
                          type="button"
                          onClick={() => { setMode("forgot-password"); setError(null) }}
                          className="text-[11px] transition-colors hover:opacity-80"
                          style={{ color: "oklch(0.65 0.22 258)" }}
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-white/25" />
                      <Input
                        id="auth-password"
                        type={showPass ? "text" : "password"}
                        placeholder={mode === "signup" ? "Min 6 characters" : "Your password"}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                        className="pl-10 pr-11 h-12 rounded-xl text-white placeholder:text-white/20 text-sm"
                        style={{
                          background: "oklch(1 0 0 / 5%)",
                          border: "1px solid oklch(1 0 0 / 10%)",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(v => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
                      >
                        {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div
                    className="rounded-xl px-4 py-3 text-sm"
                    style={{ background: "oklch(0.62 0.22 25 / 12%)", border: "1px solid oklch(0.62 0.22 25 / 25%)", color: "oklch(0.80 0.15 25)" }}
                  >
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 rounded-xl font-bold text-sm text-white transition-all duration-200 relative overflow-hidden group disabled:opacity-60"
                  style={{
                    background: loading
                      ? "oklch(0.3 0.08 265)"
                      : "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                    boxShadow: loading ? "none" : "0 0 24px oklch(0.52 0.28 295 / 35%), 0 4px 15px oklch(0.52 0.28 295 / 20%)",
                  }}
                >
                  {/* Shimmer on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "linear-gradient(135deg, oklch(1 0 0 / 10%), transparent, oklch(1 0 0 / 5%))" }} />
                  {loading ? (
                    <Loader2 className="size-5 animate-spin mx-auto" />
                  ) : (
                    <span className="relative">
                      {mode === "login" ? "Sign In" : mode === "signup" ? "Create Account" : "Send Reset Link"}
                    </span>
                  )}
                </button>
              </form>

              {/* Continue as guest */}
              {onClose && mode === "login" && (
                <button
                  onClick={onClose}
                  className="w-full mt-3 h-11 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
                  style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid oklch(1 0 0 / 8%)", color: "oklch(1 0 0 / 40%)" }}
                >
                  <User className="size-4 opacity-60" />
                  Continue as Guest
                </button>
              )}

              {/* Switch mode */}
              {mode !== "forgot-password" && (
                <div className="mt-5 text-center">
                  <span className="text-white/30 text-sm">
                    {mode === "login" ? "Don't have an account? " : "Already have an account? "}
                  </span>
                  <button
                    onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(null) }}
                    className="text-sm font-bold hover:opacity-80 transition-opacity"
                    style={{ color: "oklch(0.72 0.22 295)" }}
                  >
                    {mode === "login" ? "Sign Up" : "Sign In"}
                  </button>
                </div>
              )}

              {mode === "forgot-password" && (
                <div className="mt-5 text-center">
                  <button
                    onClick={() => { setMode("login"); setError(null) }}
                    className="text-sm font-semibold flex items-center justify-center gap-1.5 mx-auto hover:opacity-80 transition-opacity"
                    style={{ color: "oklch(0.65 0.22 258)" }}
                  >
                    <ArrowLeft className="size-4" />
                    Back to Sign In
                  </button>
                </div>
              )}

              <p className="mt-6 text-center text-[11px] text-white/20">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
