import { useEffect, useState } from "react"
import { Star, Lock } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/lib/auth"
import { useSiteSettings } from "@/components/site-settings"

type PlatformPage = "dashboard" | "games" | "leaderboard" | "achievements" | "profile"

interface AchievementsPageProps {
  onNavigate: (page: PlatformPage) => void
}

interface AchievementDef {
  id: string
  name: string
  description: string
  icon: string
  category: string
  xpReward: number
  rarity: "common" | "rare" | "epic" | "legendary"
}

const ACHIEVEMENT_DEFS: AchievementDef[] = [
  // Gameplay
  { id: "first_game", name: "First Steps", description: "Play your first game", icon: "🎮", category: "Gameplay", xpReward: 50, rarity: "common" },
  { id: "score_100", name: "Century", description: "Score 100 points in any game", icon: "💯", category: "Gameplay", xpReward: 75, rarity: "common" },
  { id: "score_500", name: "High Roller", description: "Score 500 points in any game", icon: "🎰", category: "Gameplay", xpReward: 150, rarity: "rare" },
  { id: "score_1000", name: "Elite Player", description: "Score 1000 points in any game", icon: "🏅", category: "Gameplay", xpReward: 300, rarity: "epic" },
  { id: "snake_100", name: "Snake Charmer", description: "Score 100 in Snake Classic", icon: "🐍", category: "Gameplay", xpReward: 100, rarity: "common" },
  { id: "snake_500", name: "Anaconda", description: "Score 500 in Snake Classic", icon: "🌀", category: "Gameplay", xpReward: 250, rarity: "rare" },
  // Social / Profile
  { id: "first_login", name: "Welcome!", description: "Log in to GameVerse for the first time", icon: "👋", category: "Profile", xpReward: 50, rarity: "common" },
  { id: "streak_3", name: "On a Roll", description: "Login 3 days in a row", icon: "🔥", category: "Profile", xpReward: 100, rarity: "common" },
  { id: "streak_7", name: "Week Warrior", description: "Login 7 days in a row", icon: "⚡", category: "Profile", xpReward: 200, rarity: "rare" },
  { id: "streak_30", name: "Dedicated Gamer", description: "Login 30 days in a row", icon: "💎", category: "Profile", xpReward: 1000, rarity: "legendary" },
  // XP milestones
  { id: "xp_500", name: "Rising Star", description: "Earn 500 total XP", icon: "⭐", category: "Milestones", xpReward: 50, rarity: "common" },
  { id: "xp_1000", name: "XP Hunter", description: "Earn 1,000 total XP", icon: "🌟", category: "Milestones", xpReward: 100, rarity: "common" },
  { id: "xp_5000", name: "XP Master", description: "Earn 5,000 total XP", icon: "💫", category: "Milestones", xpReward: 300, rarity: "rare" },
  { id: "xp_10000", name: "Legendary", description: "Earn 10,000 total XP", icon: "🏆", category: "Milestones", xpReward: 1000, rarity: "legendary" },
  // Special
  { id: "founder", name: "Founding Member", description: "Join GameVerse as a Founding Member", icon: "👑", category: "Special", xpReward: 500, rarity: "legendary" },
  { id: "top_10", name: "Top 10", description: "Reach the global top 10 leaderboard", icon: "🥇", category: "Special", xpReward: 500, rarity: "epic" },
]

const RARITY_COLORS = {
  common: "oklch(0.72 0.03 265)",
  rare: "oklch(0.58 0.22 258)",
  epic: "oklch(0.52 0.28 295)",
  legendary: "oklch(0.78 0.18 65)",
}

const RARITY_LABELS = { common: "Common", rare: "Rare", epic: "Epic", legendary: "Legendary" }

export function AchievementsPage({ onNavigate: _ }: AchievementsPageProps) {
  const { user, profile } = useAuth()
  const { settings } = useSiteSettings()
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState<string>("All")
  const [loading, setLoading] = useState(true)
  const accentColor = settings.accentColor

  const categories = ["All", ...Array.from(new Set(ACHIEVEMENT_DEFS.map(a => a.category)))]

  useEffect(() => {
    if (!user) { setLoading(false); return }
    supabase
      .from("user_achievements")
      .select("achievement_id")
      .eq("user_id", user.id)
      .then(({ data }) => {
        if (data) setUnlocked(new Set(data.map(r => r.achievement_id)))
        setLoading(false)
      })
  }, [user])

  const filtered = ACHIEVEMENT_DEFS.filter(a => filter === "All" || a.category === filter)
  const unlockedCount = ACHIEVEMENT_DEFS.filter(a => unlocked.has(a.id)).length
  const pct = Math.round((unlockedCount / ACHIEVEMENT_DEFS.length) * 100)

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-black text-foreground mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>
          Achievements
        </h2>
        <p className="text-sm text-muted-foreground">Unlock achievements by completing challenges</p>
      </div>

      {/* Progress summary */}
      <div
        className="mb-6 rounded-2xl p-5 flex items-center gap-6"
        style={{ background: `${accentColor.replace(")", " / 8%)")}`, border: `1px solid ${accentColor.replace(")", " / 20%)")}` }}
      >
        <div className="relative w-20 h-20 shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9155" fill="none" strokeWidth="2.5" stroke="oklch(1 0 0 / 10%)" />
            <circle cx="18" cy="18" r="15.9155" fill="none" strokeWidth="2.5"
              stroke={accentColor}
              strokeDasharray={`${pct} ${100 - pct}`}
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 4px ${accentColor.replace(")", " / 60%)")})` }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>{pct}%</span>
          </div>
        </div>
        <div>
          <p className="text-2xl font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
            {unlockedCount} <span className="text-muted-foreground font-normal text-base">/ {ACHIEVEMENT_DEFS.length}</span>
          </p>
          <p className="text-sm text-muted-foreground">Achievements unlocked</p>
          {profile && <p className="text-xs mt-1" style={{ color: accentColor }}>Level {profile.level} · {profile.total_xp.toLocaleString()} XP earned</p>}
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0"
            style={{
              background: filter === c ? accentColor : "oklch(1 0 0 / 5%)",
              color: filter === c ? "white" : "var(--muted-foreground)",
              border: `1px solid ${filter === c ? accentColor : "oklch(1 0 0 / 12%)"}`,
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Achievements grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="rounded-xl h-28 animate-pulse" style={{ background: "oklch(1 0 0 / 5%)" }} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(a => {
            const done = unlocked.has(a.id)
            const rarityColor = RARITY_COLORS[a.rarity]
            return (
              <div
                key={a.id}
                className="rounded-xl p-4 flex gap-3 transition-all"
                style={{
                  background: done ? `${rarityColor.replace(")", " / 8%)")}` : "oklch(1 0 0 / 3%)",
                  border: `1px solid ${done ? rarityColor.replace(")", " / 30%)") : "oklch(1 0 0 / 8%)"}`,
                  opacity: done ? 1 : 0.6,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                  style={{
                    background: done ? `${rarityColor.replace(")", " / 20%)")}` : "oklch(1 0 0 / 5%)",
                    border: `1px solid ${done ? rarityColor.replace(")", " / 40%)") : "oklch(1 0 0 / 10%)"}`,
                  }}
                >
                  {done ? a.icon : <Lock className="size-5 text-muted-foreground" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-foreground truncate">{a.name}</p>
                    <span
                      className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 uppercase tracking-wide"
                      style={{ background: `${rarityColor.replace(")", " / 20%)")}`, color: rarityColor }}
                    >
                      {RARITY_LABELS[a.rarity]}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{a.description}</p>
                  <div className="flex items-center gap-1">
                    <Star className="size-3" style={{ color: done ? rarityColor : "var(--muted-foreground)" }} />
                    <span className="text-[11px] font-semibold" style={{ color: done ? rarityColor : "var(--muted-foreground)" }}>
                      +{a.xpReward} XP
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
