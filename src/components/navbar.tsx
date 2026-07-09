import { useState, useEffect, useRef } from "react"
import { Gamepad2, Menu, X, Sun, Moon, Settings, Eye, User, Trophy, Star, LogOut, ChevronDown, Award, Shield } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { SettingsPanel } from "@/components/site-settings"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Preview", href: "#preview" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Founders", href: "#founding-members" },
  { label: "Notify Me", href: "#newsletter" },
]

const LAUNCH_DATE = new Date("2027-01-01T00:00:00Z")

function getTime() {
  const diff = Math.max(0, LAUNCH_DATE.getTime() - Date.now())
  return {
    d: Math.floor(diff / (1000 * 60 * 60 * 24)),
    h: Math.floor((diff / (1000 * 60 * 60)) % 24),
    m: Math.floor((diff / (1000 * 60)) % 60),
    s: Math.floor((diff / 1000) % 60),
  }
}

function MiniCountdown() {
  const [t, setT] = useState(getTime)

  useEffect(() => {
    const id = setInterval(() => setT(getTime()), 1000)
    return () => clearInterval(id)
  }, [])

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <div
      className="hidden md:flex items-center gap-1 text-[11px] font-black tabular-nums px-3 py-1.5 rounded-lg"
      style={{
        fontFamily: "Orbitron, sans-serif",
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
      }}
    >
      <span className="text-neon-purple">{t.d}D</span>
      <span className="text-muted-foreground mx-0.5">:</span>
      <span className="text-neon-blue">{pad(t.h)}H</span>
      <span className="text-muted-foreground mx-0.5">:</span>
      <span className="text-neon-cyan">{pad(t.m)}M</span>
      <span className="text-muted-foreground mx-0.5">:</span>
      <span className="text-neon-pink" style={{ animation: "pulse 1s step-start infinite" }}>
        {pad(t.s)}S
      </span>
    </div>
  )
}

function ThemeBtn() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) return <div className="size-8" />

  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="size-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
      }}
    >
      {isDark ? <Sun className="size-3.5 text-neon-cyan" /> : <Moon className="size-3.5 text-neon-purple" />}
    </button>
  )
}

function UserDropdown({
  user,
  profile,
  onSignOut,
}: {
  user: { email?: string } | null
  profile: { username: string; display_name: string | null; level: number; title: string; avatar_color: string } | null
  onSignOut: () => void
}) {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const initials = profile?.username?.slice(0, 2).toUpperCase() || user?.email?.slice(0, 2).toUpperCase() || "GV"
  const displayName = profile?.display_name || profile?.username || user?.email?.split("@")[0] || "User"

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all"
        style={{
          background: "var(--glass-surface)",
          border: "1px solid var(--glass-border-color)",
        }}
      >
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
          style={{
            background: profile?.avatar_color
              ? `linear-gradient(135deg, ${profile.avatar_color}, ${profile.avatar_color.replace(")", " / 70%)")})`
              : "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
          }}
        >
          {initials}
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-xs font-semibold text-foreground truncate max-w-[100px]">{displayName}</p>
          <p className="text-[10px] text-muted-foreground">Lvl {profile?.level || 1} • {profile?.title || "Newcomer"}</p>
        </div>
        <ChevronDown className={`size-3.5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-56 rounded-xl overflow-hidden shadow-2xl z-50"
          style={{
            background: "var(--background)",
            border: "1px solid var(--glass-border-color)",
            boxShadow: "0 20px 40px oklch(0 0 0 / 30%)",
          }}
        >
          {/* Header */}
          <div
            className="px-4 py-3 border-b"
            style={{
              borderColor: "var(--glass-border-color)",
              background: "oklch(0.52 0.28 295 / 8%)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                style={{
                  background: profile?.avatar_color
                    ? `linear-gradient(135deg, ${profile.avatar_color}, ${profile.avatar_color.replace(")", " / 70%)")})`
                    : "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                }}
              >
                {initials}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{displayName}</p>
                <p className="text-[11px] text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div
            className="px-4 py-2 border-b flex items-center justify-between"
            style={{ borderColor: "var(--glass-border-color)" }}
          >
            <div className="flex items-center gap-1.5">
              <Trophy className="size-3.5 text-neon-gold" />
              <span className="text-xs font-medium">Level {profile?.level || 1}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="size-3.5 text-neon-purple" />
              <span className="text-[11px] font-semibold">{profile?.title || "Newcomer"}</span>
            </div>
          </div>

          {/* Menu items */}
          <div className="py-2">
            <button
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/20 transition-colors"
              onClick={() => {
                setOpen(false)
                // Could open profile page
              }}
            >
              <User className="size-4" />
              My Profile
            </button>
            <button
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/20 transition-colors"
              onClick={() => {
                setOpen(false)
                // Could open achievements
              }}
            >
              <Award className="size-4" />
              Achievements
            </button>
            <button
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/20 transition-colors"
              onClick={() => {
                setOpen(false)
                // Could open founder badge
              }}
            >
              <Shield className="size-4" />
              <span>Founder Badge</span>
              <span
                className="text-[10px] px-1.5 py-0.5 rounded"
                style={{ background: "oklch(0.52 0.28 295 / 15%)", color: "oklch(0.72 0.22 295)" }}
              >
                Beta
              </span>
            </button>
          </div>

          {/* Logout */}
          <div className="p-2 border-t" style={{ borderColor: "var(--glass-border-color)" }}>
            <button
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
              onClick={() => {
                setOpen(false)
                onSignOut()
              }}
            >
              <LogOut className="size-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

interface NavbarProps {
  onAuthClick?: () => void
  onOpenBetaModal?: () => void
}

export function Navbar({ onAuthClick, onOpenBetaModal }: NavbarProps) {
  const { user, profile, signOut } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Listen for settings open event from keyboard shortcuts
  useEffect(() => {
    const handleOpenSettings = () => setSettingsOpen(true)
    window.addEventListener("gameverse:open-settings", handleOpenSettings)
    return () => window.removeEventListener("gameverse:open-settings", handleOpenSettings)
  }, [])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 h-16 flex items-center px-4 sm:px-6 transition-all duration-500"
        style={{
          background: scrolled
            ? "oklch(0.1 0.02 265 / 80%)"
            : "transparent",
          borderBottom: scrolled
            ? "1px solid oklch(1 0 0 / 12%)"
            : "1px solid transparent",
          backdropFilter: scrolled ? "blur(32px) saturate(180%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(32px) saturate(180%)" : "none",
          boxShadow: scrolled ? "0 8px 40px oklch(0 0 0 / 25%)" : "none",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 shrink-0 mr-4"
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-transform duration-300 hover:scale-110"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              boxShadow: "0 0 16px oklch(0.52 0.28 295 / 50%)",
            }}
          >
            <Gamepad2 className="size-4 text-white" />
          </div>
          <span
            className="text-sm font-black tracking-widest gradient-text-purple hidden sm:block"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            GAMEVERSE
          </span>
        </button>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="px-3 py-1.5 rounded-md text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-accent/30"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right side buttons */}
        <div className="flex items-center gap-2 ml-auto">
          <MiniCountdown />

          {/* Test the Platform button */}
          <Button
            size="sm"
            className="hidden md:flex items-center gap-2 h-8 px-3 text-xs font-semibold"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.18 155 / 20%), oklch(0.69 0.15 210 / 20%))",
              border: "1px solid oklch(0.72 0.18 155 / 40%)",
              color: "oklch(0.72 0.18 155)",
            }}
            onClick={() => onOpenBetaModal?.()}
          >
            <Eye className="size-3.5" />
            Test the Platform
          </Button>

          {/* User dropdown or Sign In button */}
          {user ? (
            <UserDropdown user={user} profile={profile} onSignOut={handleSignOut} />
          ) : onAuthClick ? (
            <button
              onClick={onAuthClick}
              className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-all hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              }}
            >
              Sign In
            </button>
          ) : null}

          <ThemeBtn />
          <button
            onClick={() => setSettingsOpen(true)}
            className="size-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
            aria-label="Open settings"
          >
            <Settings className="size-3.5" />
          </button>
          <button
            className="lg:hidden size-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </header>

      {/* Settings Panel */}
      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="fixed top-16 left-0 right-0 z-40 py-3 px-4 border-b"
          style={{
            background: "var(--background)",
            borderColor: "var(--glass-border-color)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* User info in mobile */}
          {user && (
            <div
              className="flex items-center gap-2.5 px-4 py-3 mb-3 rounded-xl"
              style={{
                background: "oklch(0.52 0.28 295 / 10%)",
                border: "1px solid oklch(0.52 0.28 295 / 20%)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                style={{
                  background: profile?.avatar_color
                    ? `linear-gradient(135deg, ${profile.avatar_color}, ${profile.avatar_color.replace(")", " / 70%)")})`
                    : "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                }}
              >
                {profile?.username?.slice(0, 2).toUpperCase() || user.email?.slice(0, 2).toUpperCase() || "GV"}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-foreground">{profile?.display_name || profile?.username || user.email?.split("@")[0]}</p>
                <p className="text-xs text-muted-foreground">Level {profile?.level || 1} • {profile?.title || "Newcomer"}</p>
              </div>
              <button
                onClick={() => { setMobileOpen(false); handleSignOut() }}
                className="text-destructive"
              >
                <LogOut className="size-5" />
              </button>
            </div>
          )}

          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-left transition-colors text-muted-foreground hover:text-foreground hover:bg-accent/30"
              >
                {link.label}
              </button>
            ))}

            {/* Test the Platform - Mobile */}
            <button
              onClick={() => { setMobileOpen(false); onOpenBetaModal?.() }}
              className="mt-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-center transition-all flex items-center justify-center gap-2"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.18 155 / 15%), oklch(0.69 0.15 210 / 15%))",
                border: "1px solid oklch(0.72 0.18 155 / 30%)",
                color: "oklch(0.72 0.18 155)",
              }}
            >
              <Eye className="size-4" />
              Test the Platform
            </button>

            {!user && onAuthClick && (
              <button
                onClick={() => { setMobileOpen(false); onAuthClick() }}
                className="mt-2 px-4 py-2.5 rounded-lg text-sm font-bold text-white text-center transition-all"
                style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
              >
                Sign In
              </button>
            )}
          </nav>
          {/* Mini countdown in mobile menu */}
          <div className="mt-3 pt-3 border-t border-border">
            <MiniCountdown />
          </div>
        </div>
      )}
    </>
  )
}
