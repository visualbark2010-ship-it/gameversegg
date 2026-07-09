import { useEffect, useState } from "react"
import { Rocket, MessageSquare, Map, Gamepad2, Bot, Trophy, Users, Star, Zap, Shield, Sparkles, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PlatformComingSoonModal } from "@/components/platform-coming-soon"
import { HeroAnnouncementBadge } from "@/components/announcement-bar"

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

function HeroCountdown() {
  const [time, setTime] = useState(getTimeLeft)
  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])
  const units = [
    { v: time.d, l: "D" },
    { v: time.h, l: "H" },
    { v: time.m, l: "M" },
    { v: time.s, l: "S" },
  ]
  return (
    <div className="flex items-center gap-1.5">
      {units.map(({ v, l }, i) => (
        <div key={l} className="flex items-center gap-1.5">
          <div className="flex flex-col items-center">
            <span
              className="text-xs font-black tabular-nums leading-none"
              style={{ fontFamily: "Orbitron, sans-serif", color: "oklch(0.52 0.28 295)" }}
            >
              {String(v).padStart(2, "0")}
            </span>
            <span className="text-[8px] text-muted-foreground/60 leading-none mt-0.5">{l}</span>
          </div>
          {i < 3 && (
            <span className="text-xs font-black text-muted-foreground/40 mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>:</span>
          )}
        </div>
      ))}
    </div>
  )
}

function FloatingPlanet({ size, color, x, y, delay, ring = false }: {
  size: number; color: string; x: string; y: string; delay: string; ring?: boolean
}) {
  return (
    <div
      className="absolute pointer-events-none animate-float"
      style={{ left: x, top: y, animationDelay: delay, animationDuration: "8s" }}
    >
      <div
        className="rounded-full relative"
        style={{
          width: size, height: size,
          background: `radial-gradient(circle at 35% 30%, ${color}, ${color.replace(")", " / 40%)")} 60%, transparent)`,
          boxShadow: `0 0 ${size * 0.6}px ${color.replace(")", " / 35%)")}`,
        }}
      >
        {ring && (
          <div
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor: `${color.replace(")", " / 40%)")}`,
              transform: "rotateX(65deg) scale(1.6)",
              boxShadow: `0 0 ${size * 0.4}px ${color.replace(")", " / 20%)")}`,
            }}
          />
        )}
        {/* Planet surface details */}
        <div
          className="absolute rounded-full opacity-30"
          style={{
            width: size * 0.3, height: size * 0.15,
            left: "20%", top: "30%",
            background: "oklch(1 0 0 / 30%)",
            filter: "blur(4px)",
          }}
        />
      </div>
    </div>
  )
}

function UIMockup() {
  return (
    <div
      className="relative w-full max-w-md mx-auto rounded-2xl overflow-hidden"
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 0 80px oklch(0.52 0.28 295 / 25%), 0 40px 80px oklch(0 0 0 / 35%)",
      }}
    >
      {/* Gradient top glow */}
      <div
        className="absolute -top-px left-1/4 right-1/4 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.52 0.28 295 / 80%), transparent)" }}
      />

      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b border-border"
        style={{ background: "oklch(0.52 0.28 295 / 8%)" }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-destructive opacity-70" />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "oklch(0.78 0.18 65 / 70%)" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "oklch(0.72 0.18 155 / 70%)" }} />
        </div>
        <div
          className="flex-1 h-4 rounded text-[10px] flex items-center px-2 font-mono text-muted-foreground/60"
          style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}
        >
          gameverse.gg
        </div>
        <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "oklch(0.72 0.18 155)" }} />
      </div>

      <div className="flex h-64 sm:h-72">
        {/* Sidebar */}
        <div className="w-12 flex flex-col items-center py-3 gap-3 border-r border-border" style={{ background: "oklch(0.52 0.28 295 / 5%)" }}>
          {[Gamepad2, Trophy, Users, Bot, Star].map((Icon, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: i === 0 ? "oklch(0.52 0.28 295 / 25%)" : "transparent",
                border: i === 0 ? "1px solid oklch(0.52 0.28 295 / 50%)" : "none",
                boxShadow: i === 0 ? "0 0 8px oklch(0.52 0.28 295 / 30%)" : "none",
              }}
            >
              <Icon className="size-3.5" style={{ color: i === 0 ? "oklch(0.52 0.28 295)" : "oklch(0.62 0.03 265)" }} />
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* User profile bar */}
          <div className="flex items-center gap-2.5 px-3 py-2.5 border-b border-border">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
              style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.58 0.22 258))" }}
            >
              GX
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-semibold text-foreground truncate">GamerX_Pro</div>
              <div className="text-[10px] text-neon-cyan flex items-center gap-1">
                <Zap className="size-2.5" /> Level 42 · 8,240 XP
              </div>
            </div>
            <div
              className="text-[9px] font-bold px-1.5 py-0.5 rounded"
              style={{ background: "oklch(0.52 0.28 295 / 20%)", color: "oklch(0.52 0.28 295)", border: "1px solid oklch(0.52 0.28 295 / 30%)" }}
            >
              FOUNDER
            </div>
          </div>

          {/* Featured game card */}
          <div className="px-3 pt-2.5 pb-2">
            <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Featured Game</div>
            <div
              className="rounded-lg p-2.5 flex items-center gap-2.5"
              style={{ background: "oklch(0.52 0.28 295 / 10%)", border: "1px solid oklch(0.52 0.28 295 / 25%)" }}
            >
              <div
                className="w-9 h-9 rounded-md flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 40%), oklch(0.58 0.22 258 / 40%))" }}
              >
                <Gamepad2 className="size-4 text-neon-purple" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-semibold text-foreground truncate">Neon Blitz</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="flex">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className="size-2.5 fill-current" style={{ color: s <= 4 ? "oklch(0.78 0.18 65)" : "oklch(0.62 0.03 265)" }} />
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground">2.4k players</span>
                </div>
              </div>
              <div
                className="text-[10px] font-semibold px-2 py-1 rounded-md shrink-0"
                style={{ background: "oklch(0.52 0.28 295)", color: "white", boxShadow: "0 0 8px oklch(0.52 0.28 295 / 40%)" }}
              >
                Play
              </div>
            </div>
          </div>

          {/* AI assistant snippet */}
          <div className="px-3 py-2">
            <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Bot className="size-3 text-neon-cyan" /> AI Assistant
            </div>
            <div
              className="rounded-lg px-2.5 py-2 text-[10px] text-muted-foreground"
              style={{ background: "oklch(0.69 0.15 210 / 8%)", border: "1px solid oklch(0.69 0.15 210 / 25%)" }}
            >
              "Based on your playstyle, try <span className="text-neon-cyan font-semibold">Pixel Racer</span> — it matches your high-score focus!"
            </div>
          </div>

          {/* Community feed */}
          <div className="px-3 pt-1 pb-2 border-t border-border mt-auto">
            <div className="flex items-center gap-2">
              {["SpeedRun_King", "NitroAce", "BladeX"].map((name, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${["oklch(0.52 0.28 295)", "oklch(0.58 0.22 258)", "oklch(0.69 0.15 210)"][i]}, oklch(0.25 0.1 265))`,
                    }}
                  >
                    {name[0]}
                  </div>
                  <span className="text-[9px] text-muted-foreground hidden sm:block">{name}</span>
                </div>
              ))}
              <span className="text-[9px] text-muted-foreground ml-auto">+1.2k online</span>
            </div>
          </div>
        </div>
      </div>

      {/* XP progress bar at bottom */}
      <div
        className="px-4 py-2.5 border-t border-border"
        style={{ background: "oklch(0.52 0.28 295 / 5%)" }}
      >
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-muted-foreground">XP Progress</span>
          <span className="text-[10px] font-bold text-neon-purple">8,240 / 10,000</span>
        </div>
        <div className="h-1.5 rounded-full" style={{ background: "var(--glass-surface)" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: "82%",
              background: "linear-gradient(90deg, oklch(0.52 0.28 295), oklch(0.69 0.15 210))",
              boxShadow: "0 0 8px oklch(0.52 0.28 295 / 50%)",
            }}
          />
        </div>
      </div>
    </div>
  )
}

export function HeroSection() {
  const [showComingSoon, setShowComingSoon] = useState(false)

  return (
    <>
    {showComingSoon && <PlatformComingSoonModal onClose={() => setShowComingSoon(false)} />}
    <section className="relative min-h-screen flex items-center pt-24 pb-8 px-4 overflow-hidden">
      {/* Deep background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(ellipse, oklch(0.52 0.28 295), transparent 65%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl"
          style={{ background: "radial-gradient(ellipse, oklch(0.58 0.22 258), transparent)" }}
        />
      </div>

      {/* Floating planets */}
      <FloatingPlanet size={64} color="oklch(0.52 0.28 295)" x="4%" y="15%" delay="0s" ring />
      <FloatingPlanet size={36} color="oklch(0.58 0.22 258)" x="92%" y="25%" delay="1s" />
      <FloatingPlanet size={24} color="oklch(0.69 0.15 210)" x="8%" y="70%" delay="2s" />
      <FloatingPlanet size={48} color="oklch(0.65 0.25 320)" x="88%" y="65%" delay="1.5s" ring />
      <FloatingPlanet size={18} color="oklch(0.72 0.18 155)" x="50%" y="85%" delay="0.8s" />

      {/* Floating ambient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 left-16 w-32 h-32 rounded-full opacity-20 animate-float blur-2xl"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295), transparent 70%)" }}
        />
        <div
          className="absolute top-1/3 right-12 w-20 h-20 rounded-full opacity-15 animate-float-reverse blur-xl"
          style={{ background: "radial-gradient(circle, oklch(0.58 0.22 258), transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-16 h-16 rounded-full opacity-12 animate-float-slow blur-lg"
          style={{ background: "radial-gradient(circle, oklch(0.69 0.15 210), transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* LEFT: Text */}
          <div className="text-center lg:text-left">
            {/* Announcement badge */}
            <div className="mb-4 flex justify-center lg:justify-start">
              <HeroAnnouncementBadge />
            </div>

            {/* Badge + Countdown */}
            <div className="mb-6 flex flex-wrap items-center gap-3 justify-center lg:justify-start">
              <div
                className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold overflow-hidden"
                style={{
                  background: "var(--glass-surface)",
                  border: "1px solid oklch(0.52 0.28 295 / 40%)",
                  boxShadow: "0 0 20px oklch(0.52 0.28 295 / 15%)",
                }}
              >
                {/* Beam sweep effect */}
                <div
                  className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-beam-sweep pointer-events-none"
                />
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "oklch(0.52 0.28 295)" }} />
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "oklch(0.52 0.28 295)" }} />
                </span>
                <span className="text-neon-purple font-bold">Coming Soon</span>
                <span className="text-muted-foreground/60">—</span>
                <span className="text-foreground/80">January 2027</span>
              </div>
              <div
                className="inline-flex items-center gap-2 px-3 py-2 rounded-full"
                style={{
                  background: "var(--glass-surface)",
                  border: "1px solid oklch(0.52 0.28 295 / 20%)",
                }}
              >
                <HeroCountdown />
              </div>
            </div>

            {/* Headline */}
            <h1 className="mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05]">
              <span className="block text-foreground">The Future of</span>
              <span className="block gradient-text-shimmer">Browser Gaming</span>
              <span className="block text-foreground">is Almost Here.</span>
            </h1>

            {/* Subheading */}
            <p className="mb-8 max-w-xl text-lg text-muted-foreground leading-relaxed mx-auto lg:mx-0">
              Play 100+ browser games, connect with gamers worldwide, earn achievements, and get
              AI-powered recommendations — all in one platform.
            </p>

            {/* Feature pills */}
            <div className="mb-8 flex flex-wrap gap-2 justify-center lg:justify-start">
              {[
                { icon: Gamepad2, label: "100+ Games", color: "oklch(0.52 0.28 295)" },
                { icon: Bot, label: "AI Assistant", color: "oklch(0.69 0.15 210)" },
                { icon: Trophy, label: "Leaderboards", color: "oklch(0.78 0.18 65)" },
                { icon: Shield, label: "Achievements", color: "oklch(0.65 0.25 320)" },
                { icon: Sparkles, label: "Communities", color: "oklch(0.72 0.18 155)" },
              ].map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium"
                  style={{
                    background: `${color.replace(")", " / 10%)")}`,
                    border: `1px solid ${color.replace(")", " / 25%)")}`,
                    color,
                  }}
                >
                  <Icon className="size-3" />
                  {label}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {/* Test the Platform - prominent CTA */}
              <Button
                size="lg"
                className="gap-2 font-bold px-8 h-12 text-white"
                style={{
                  background: "linear-gradient(135deg, oklch(0.72 0.18 155), oklch(0.69 0.15 210))",
                  boxShadow: "0 0 30px oklch(0.72 0.18 155 / 40%)",
                }}
                onClick={() => setShowComingSoon(true)}
              >
                <Eye className="size-5" />
                Test the Platform
              </Button>
              <Button
                size="lg"
                className="gap-2 font-bold px-8 h-12 animate-pulse-glow-purple text-white"
                style={{
                  background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.28 280))",
                  boxShadow: "0 0 30px oklch(0.52 0.28 295 / 30%)",
                }}
                onClick={() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Rocket className="size-5" />
                Notify Me
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 font-semibold px-8 h-12"
                style={{
                  borderColor: "oklch(0.58 0.22 258 / 50%)",
                  color: "oklch(0.58 0.22 258)",
                }}
                asChild
              >
                <a href="https://discord.gg/gameverse" target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="size-5" />
                  Join Discord
                </a>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="gap-2 font-semibold px-8 h-12 text-muted-foreground hover:text-foreground"
                onClick={() => document.getElementById("roadmap")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Map className="size-5" />
                View Roadmap
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap gap-8 justify-center lg:justify-start">
              {[
                { label: "Games at Launch", value: "100+", color: "oklch(0.52 0.28 295)" },
                { label: "Communities", value: "50+", color: "oklch(0.69 0.15 210)" },
                { label: "Launch Date", value: "Jan 2027", color: "oklch(0.78 0.18 65)" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center lg:items-start">
                  <span
                    className="text-2xl font-black"
                    style={{ fontFamily: "Orbitron, sans-serif", color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: UI mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-sm lg:max-w-md transform lg:rotate-1 hover:rotate-0 transition-transform duration-700 hover:scale-105">
              <UIMockup />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40 z-10">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-muted-foreground/30 to-transparent" />
      </div>
    </section>
    </>
  )
}
