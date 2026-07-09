import { useState } from "react"
import {
  Home, Gamepad2, Trophy, Star, Zap, User, Settings, LogOut,
  Menu, X, ChevronRight, Bell, Search,
} from "lucide-react"
import { useAuth, xpProgressInLevel } from "@/lib/auth"
import { Dashboard } from "@/components/platform/dashboard"
import { GamesPage } from "@/components/platform/games-page"
import { LeaderboardPage } from "@/components/platform/leaderboard-page"
import { AchievementsPage } from "@/components/platform/achievements-page"
import { ProfilePage } from "@/components/platform/profile-page"
import { useSiteSettings } from "@/components/site-settings"

type PlatformPage = "dashboard" | "games" | "leaderboard" | "achievements" | "profile"

const NAV = [
  { id: "dashboard" as const, label: "Home", icon: Home },
  { id: "games" as const, label: "Games", icon: Gamepad2 },
  { id: "leaderboard" as const, label: "Leaderboard", icon: Trophy },
  { id: "achievements" as const, label: "Achievements", icon: Star },
  { id: "profile" as const, label: "Profile", icon: User },
]

function XPBar({ totalXP, className = "" }: { totalXP: number; className?: string }) {
  const { current, needed, level } = xpProgressInLevel(totalXP)
  const pct = Math.min(100, (current / needed) * 100)
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] text-muted-foreground">Lv {level}</span>
        <span className="text-[10px] text-muted-foreground">{current}/{needed} XP</span>
      </div>
      <div className="h-1.5 rounded-full" style={{ background: "oklch(1 0 0 / 8%)" }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, oklch(0.52 0.28 295), oklch(0.69 0.15 210))",
            boxShadow: "0 0 6px oklch(0.52 0.28 295 / 60%)",
          }}
        />
      </div>
    </div>
  )
}

export function PlatformShell() {
  const { profile, signOut } = useAuth()
  const { settings } = useSiteSettings()
  const [page, setPage] = useState<PlatformPage>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const avatarInitial = (profile?.username || "?")[0].toUpperCase()
  const accentColor = settings.accentColor

  const PageComponent = {
    dashboard: Dashboard,
    games: GamesPage,
    leaderboard: LeaderboardPage,
    achievements: AchievementsPage,
    profile: ProfilePage,
  }[page]

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--background)" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "oklch(0 0 0 / 60%)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 lg:z-auto w-64 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{
          background: "oklch(0.1 0.02 265)",
          borderRight: "1px solid oklch(1 0 0 / 8%)",
        }}
      >
        {/* Logo */}
        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${accentColor}, ${accentColor.replace(")", " / 70%)")})` }}
            >
              <Gamepad2 className="size-4 text-white" />
            </div>
            <span className="text-sm font-black text-foreground tracking-wider" style={{ fontFamily: "Orbitron, sans-serif" }}>
              GAMEVERSE
            </span>
          </div>
          <button className="lg:hidden text-muted-foreground" onClick={() => setSidebarOpen(false)}>
            <X className="size-4" />
          </button>
        </div>

        {/* User card */}
        {profile && (
          <div className="mx-4 mb-4 p-3 rounded-xl" style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid oklch(1 0 0 / 8%)" }}>
            <div className="flex items-center gap-2.5 mb-2">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white shrink-0"
                style={{ background: `linear-gradient(135deg, ${profile.avatar_color}, oklch(0.3 0.2 265))` }}
              >
                {avatarInitial}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-foreground truncate">{profile.username}</p>
                <p className="text-[11px]" style={{ color: accentColor }}>{profile.title}</p>
              </div>
            </div>
            <XPBar totalXP={profile.total_xp} />
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {NAV.map(({ id, label, icon: Icon }) => {
            const active = page === id
            return (
              <button
                key={id}
                onClick={() => { setPage(id); setSidebarOpen(false) }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group"
                style={{
                  background: active ? `${accentColor.replace(")", " / 15%)")}` : "transparent",
                  color: active ? accentColor : "var(--muted-foreground)",
                  border: active ? `1px solid ${accentColor.replace(")", " / 25%)")}` : "1px solid transparent",
                }}
              >
                <Icon className="size-4 shrink-0" />
                {label}
                {active && <ChevronRight className="size-3 ml-auto opacity-60" />}
              </button>
            )
          })}
        </nav>

        {/* Bottom actions */}
        <div className="p-4 border-t space-y-1" style={{ borderColor: "oklch(1 0 0 / 8%)" }}>
          <button
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
            onClick={() => setPage("profile")}
          >
            <Settings className="size-4" />
            Settings
          </button>
          <button
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-destructive transition-all"
            onClick={signOut}
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header
          className="h-14 flex items-center gap-4 px-4 sm:px-6 shrink-0"
          style={{ borderBottom: "1px solid oklch(1 0 0 / 8%)", background: "oklch(0.1 0.02 265 / 80%)", backdropFilter: "blur(12px)" }}
        >
          <button className="lg:hidden text-muted-foreground hover:text-foreground" onClick={() => setSidebarOpen(true)}>
            <Menu className="size-5" />
          </button>

          {/* Page title */}
          <h1 className="text-sm font-bold text-foreground capitalize">{page}</h1>

          <div className="flex-1" />

          {/* Search */}
          <div
            className="hidden sm:flex items-center gap-2 px-3 h-8 rounded-lg text-sm text-muted-foreground"
            style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid oklch(1 0 0 / 10%)" }}
          >
            <Search className="size-3.5" />
            <span>Search games…</span>
          </div>

          {/* XP badge */}
          {profile && (
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: `${accentColor.replace(")", " / 12%)")}`, color: accentColor, border: `1px solid ${accentColor.replace(")", " / 25%)")}` }}
            >
              <Zap className="size-3" />
              Lv {profile.level}
            </div>
          )}

          <button className="relative text-muted-foreground hover:text-foreground transition-colors">
            <Bell className="size-5" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full" style={{ background: accentColor }} />
          </button>

          {/* Avatar */}
          {profile && (
            <button
              onClick={() => setPage("profile")}
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
              style={{ background: `linear-gradient(135deg, ${profile.avatar_color}, oklch(0.3 0.2 265))` }}
            >
              {avatarInitial}
            </button>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <PageComponent onNavigate={setPage} />
        </main>
      </div>
    </div>
  )
}
