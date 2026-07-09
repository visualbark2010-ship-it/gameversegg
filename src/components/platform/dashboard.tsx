import { useEffect, useState } from "react"
import { Zap, Trophy, Flame, Star, Gamepad2, ChevronRight, Gift, Calendar, Users } from "lucide-react"
import { useAuth, xpProgressInLevel } from "@/lib/auth"
import { useSiteSettings } from "@/components/site-settings"
import { supabase } from "@/lib/supabase"

type PlatformPage = "dashboard" | "games" | "leaderboard" | "achievements" | "profile"

interface DashboardProps {
  onNavigate: (page: PlatformPage) => void
}

const FEATURED_GAMES = [
  { name: "Snake Classic", emoji: "🐍", color: "oklch(0.72 0.18 155)", category: "Arcade", players: "8.1k", slug: "snake-classic" },
  { name: "Puzzle Lab", emoji: "🧩", color: "oklch(0.69 0.15 210)", category: "Puzzle", players: "6.3k", slug: "puzzle-lab" },
  { name: "Chess Arena", emoji: "♟️", color: "oklch(0.78 0.18 65)", category: "Board", players: "5.2k", slug: "chess-arena" },
  { name: "Neon Blitz", emoji: "⚡", color: "oklch(0.52 0.28 295)", category: "Arcade", players: "2.4k", slug: "neon-blitz" },
]

const DAILY_MISSIONS = [
  { label: "Play any game", reward: 50, done: false, icon: Gamepad2 },
  { label: "Score 100+ points", reward: 75, done: false, icon: Trophy },
  { label: "Daily login", reward: 50, done: true, icon: Calendar },
]

const ACHIEVEMENTS_PREVIEW = [
  { id: "first_game", name: "First Play", icon: "🎮", desc: "Play your first game" },
  { id: "score_100", name: "Century", icon: "💯", desc: "Score 100 points" },
  { id: "streak_3", name: "On Fire", icon: "🔥", desc: "3-day login streak" },
  { id: "top_10", name: "Rising Star", icon: "⭐", desc: "Reach top 10 leaderboard" },
]

function StatCard({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string; color: string }) {
  return (
    <div
      className="rounded-xl p-4 flex items-center gap-3"
      style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid oklch(1 0 0 / 8%)" }}
    >
      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${color.replace(")", " / 15%)")}`, border: `1px solid ${color.replace(")", " / 25%)")}` }}>
        <Icon className="size-5" style={{ color }} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>{value}</p>
      </div>
    </div>
  )
}

function GameCard({ game, onClick }: { game: typeof FEATURED_GAMES[0]; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-xl p-4 text-left transition-all hover:scale-[1.02] active:scale-[0.98] group w-full"
      style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid oklch(1 0 0 / 8%)" }}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
        style={{ background: `${game.color.replace(")", " / 20%)")}`, border: `1px solid ${game.color.replace(")", " / 30%)")}` }}>
        {game.emoji}
      </div>
      <p className="text-sm font-bold text-foreground mb-1">{game.name}</p>
      <p className="text-xs text-muted-foreground">{game.category} · {game.players} players</p>
      <div
        className="mt-3 w-full h-7 rounded-lg flex items-center justify-center text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: game.color, color: "white" }}
      >
        Play Now
      </div>
    </button>
  )
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { profile } = useAuth()
  const { settings } = useSiteSettings()
  const [topPlayers, setTopPlayers] = useState<{ username: string; total_xp: number; level: number; avatar_color: string }[]>([])
  const [, setLoadingLeaders] = useState(true)
  const accentColor = settings.accentColor

  useEffect(() => {
    supabase
      .from("user_profiles")
      .select("username, total_xp, level, avatar_color")
      .order("total_xp", { ascending: false })
      .limit(5)
      .then(({ data }) => {
        if (data) setTopPlayers(data)
        setLoadingLeaders(false)
      })
  }, [])

  const { current, needed, level } = profile ? xpProgressInLevel(profile.total_xp) : { current: 0, needed: 100, level: 1 }
  const pct = Math.min(100, (current / needed) * 100)
  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 12) return "Good morning"
    if (h < 18) return "Good afternoon"
    return "Good evening"
  })()

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-6">
      {/* Welcome banner */}
      <div
        className="rounded-2xl p-6 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${accentColor.replace(")", " / 12%)")}, oklch(0.58 0.22 258 / 8%))`,
          border: `1px solid ${accentColor.replace(")", " / 20%)")}`,
        }}
      >
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${accentColor}, transparent)`, transform: "translate(30%, -30%)" }} />
        <div className="relative">
          <p className="text-muted-foreground text-sm mb-1">{greeting},</p>
          <h2 className="text-2xl font-black text-foreground mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>
            {profile?.username ?? "Player"}
          </h2>
          <p className="text-sm text-muted-foreground mb-4">{profile?.title} · Level {level}</p>
          <div className="max-w-sm">
            <div className="flex items-center justify-between mb-1.5 text-xs text-muted-foreground">
              <span>XP Progress</span>
              <span style={{ color: accentColor }}>{current} / {needed}</span>
            </div>
            <div className="h-2 rounded-full" style={{ background: "oklch(1 0 0 / 10%)" }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${accentColor}, oklch(0.69 0.15 210))`, boxShadow: `0 0 8px ${accentColor.replace(")", " / 50%)")}` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={Zap} label="Total XP" value={profile ? profile.total_xp.toLocaleString() : "0"} color="oklch(0.52 0.28 295)" />
        <StatCard icon={Trophy} label="Level" value={`${level}`} color="oklch(0.78 0.18 65)" />
        <StatCard icon={Flame} label="Streak" value={`${profile?.streak ?? 0}d`} color="oklch(0.72 0.19 50)" />
        <StatCard icon={Star} label="Coins" value={`${profile?.coins ?? 0}`} color="oklch(0.72 0.18 155)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left col */}
        <div className="lg:col-span-2 space-y-6">
          {/* Featured games */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Gamepad2 className="size-4" style={{ color: accentColor }} />
                Trending Games
              </h3>
              <button
                onClick={() => onNavigate("games")}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                See all <ChevronRight className="size-3" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {FEATURED_GAMES.map(g => (
                <GameCard key={g.slug} game={g} onClick={() => onNavigate("games")} />
              ))}
            </div>
          </section>

          {/* Daily Missions */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Gift className="size-4" style={{ color: accentColor }} />
                Daily Missions
              </h3>
              <span className="text-xs text-muted-foreground">Resets daily</span>
            </div>
            <div className="space-y-2">
              {DAILY_MISSIONS.map(m => (
                <div
                  key={m.label}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{
                    background: m.done ? `${accentColor.replace(")", " / 8%)")}` : "oklch(1 0 0 / 3%)",
                    border: `1px solid ${m.done ? accentColor.replace(")", " / 25%)") : "oklch(1 0 0 / 8%)"}`,
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: m.done ? `${accentColor.replace(")", " / 20%)")}` : "oklch(1 0 0 / 6%)" }}
                  >
                    <m.icon className="size-4" style={{ color: m.done ? accentColor : "var(--muted-foreground)" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{m.label}</p>
                    <p className="text-xs text-muted-foreground">+{m.reward} XP</p>
                  </div>
                  <div
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background: m.done ? `${accentColor.replace(")", " / 20%)")}` : "oklch(1 0 0 / 6%)",
                      color: m.done ? accentColor : "var(--muted-foreground)",
                    }}
                  >
                    {m.done ? "Done ✓" : "Pending"}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right col */}
        <div className="space-y-6">
          {/* Leaderboard preview */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Users className="size-4" style={{ color: accentColor }} />
                Top Players
              </h3>
              <button
                onClick={() => onNavigate("leaderboard")}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                Full list <ChevronRight className="size-3" />
              </button>
            </div>
            <div
              className="rounded-xl overflow-hidden"
              style={{ border: "1px solid oklch(1 0 0 / 8%)" }}
            >
              {topPlayers.length === 0 ? (
                <div className="p-6 text-center text-sm text-muted-foreground">
                  Be the first on the leaderboard!
                </div>
              ) : (
                topPlayers.map((p, i) => (
                  <div
                    key={p.username}
                    className="flex items-center gap-3 px-3 py-2.5"
                    style={{ borderBottom: i < topPlayers.length - 1 ? "1px solid oklch(1 0 0 / 6%)" : "none" }}
                  >
                    <span className="w-5 text-center text-xs font-black"
                      style={{ color: i === 0 ? "oklch(0.78 0.18 65)" : i === 1 ? "oklch(0.72 0.03 265)" : i === 2 ? "oklch(0.62 0.12 40)" : "var(--muted-foreground)", fontFamily: "Orbitron, sans-serif" }}>
                      {i + 1}
                    </span>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
                      style={{ background: `linear-gradient(135deg, ${p.avatar_color}, oklch(0.3 0.2 265))` }}>
                      {p.username[0].toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">{p.username}</p>
                      <p className="text-[10px] text-muted-foreground">Lv {p.level}</p>
                    </div>
                    <span className="text-xs font-bold" style={{ color: accentColor }}>
                      {p.total_xp.toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Achievements preview */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Star className="size-4" style={{ color: accentColor }} />
                Achievements
              </h3>
              <button
                onClick={() => onNavigate("achievements")}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                View all <ChevronRight className="size-3" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {ACHIEVEMENTS_PREVIEW.map(a => (
                <div
                  key={a.id}
                  className="rounded-xl p-3 text-center"
                  style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid oklch(1 0 0 / 8%)" }}
                >
                  <div className="text-2xl mb-1">{a.icon}</div>
                  <p className="text-xs font-semibold text-foreground">{a.name}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{a.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
