import { useEffect, useState } from "react"
import { Trophy, Zap, Crown, Medal } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/lib/auth"
import { useSiteSettings } from "@/components/site-settings"

type PlatformPage = "dashboard" | "games" | "leaderboard" | "achievements" | "profile"

interface LeaderboardPageProps {
  onNavigate: (page: PlatformPage) => void
}

interface Player {
  username: string
  total_xp: number
  level: number
  avatar_color: string
  title: string
  streak: number
}

type Tab = "global" | "snake"

interface SnakeScore {
  player_name: string
  score: number
  achieved_at: string
}

function RankIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Crown className="size-5" style={{ color: "oklch(0.78 0.18 65)" }} />
  if (rank === 2) return <Medal className="size-4.5" style={{ color: "oklch(0.72 0.03 265)" }} />
  if (rank === 3) return <Medal className="size-4" style={{ color: "oklch(0.62 0.12 40)" }} />
  return <span className="text-xs font-black text-muted-foreground w-5 text-center" style={{ fontFamily: "Orbitron, sans-serif" }}>{rank}</span>
}

export function LeaderboardPage({ onNavigate: _ }: LeaderboardPageProps) {
  const { profile } = useAuth()
  const { settings } = useSiteSettings()
  const [tab, setTab] = useState<Tab>("global")
  const [players, setPlayers] = useState<Player[]>([])
  const [snakeScores, setSnakeScores] = useState<SnakeScore[]>([])
  const [loading, setLoading] = useState(true)
  const accentColor = settings.accentColor

  useEffect(() => {
    setLoading(true)
    if (tab === "global") {
      supabase
        .from("user_profiles")
        .select("username, total_xp, level, avatar_color, title, streak")
        .order("total_xp", { ascending: false })
        .limit(50)
        .then(({ data }) => {
          if (data) setPlayers(data)
          setLoading(false)
        })
    } else {
      supabase
        .from("game_scores")
        .select("player_name, score, achieved_at")
        .order("score", { ascending: false })
        .limit(50)
        .then(({ data }) => {
          if (data) setSnakeScores(data)
          setLoading(false)
        })
    }
  }, [tab])

  const myRank = tab === "global"
    ? players.findIndex(p => p.username === profile?.username) + 1
    : 0

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-black text-foreground mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>
          Leaderboards
        </h2>
        <p className="text-sm text-muted-foreground">See how you stack up globally</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 p-1 rounded-xl w-fit" style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid oklch(1 0 0 / 8%)" }}>
        {(["global", "snake"] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all"
            style={{
              background: tab === t ? accentColor : "transparent",
              color: tab === t ? "white" : "var(--muted-foreground)",
            }}
          >
            {t === "global" ? "Global XP" : "Snake Classic"}
          </button>
        ))}
      </div>

      {/* My rank banner */}
      {tab === "global" && profile && myRank > 0 && (
        <div
          className="mb-4 rounded-xl p-4 flex items-center gap-3"
          style={{ background: `${accentColor.replace(")", " / 10%)")}`, border: `1px solid ${accentColor.replace(")", " / 25%)")}` }}
        >
          <RankIcon rank={myRank} />
          <div className="flex-1">
            <p className="text-sm font-bold text-foreground">Your ranking</p>
            <p className="text-xs text-muted-foreground">#{myRank} of {players.length} players</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-black" style={{ color: accentColor, fontFamily: "Orbitron, sans-serif" }}>
              {profile.total_xp.toLocaleString()} XP
            </p>
            <p className="text-xs text-muted-foreground">Level {profile.level}</p>
          </div>
        </div>
      )}

      {/* List */}
      <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid oklch(1 0 0 / 8%)" }}>
        {loading ? (
          <div className="space-y-px">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse" style={{ background: "oklch(1 0 0 / 3%)" }} />
            ))}
          </div>
        ) : tab === "global" ? (
          players.length === 0 ? (
            <div className="py-16 text-center text-muted-foreground">
              <Trophy className="size-12 mx-auto mb-4 opacity-30" />
              <p className="font-semibold">No players yet</p>
              <p className="text-sm mt-1">Be the first to earn XP!</p>
            </div>
          ) : (
            players.map((p, i) => {
              const isMe = p.username === profile?.username
              return (
                <div
                  key={p.username}
                  className="flex items-center gap-4 px-4 py-3"
                  style={{
                    borderBottom: i < players.length - 1 ? "1px solid oklch(1 0 0 / 6%)" : "none",
                    background: isMe ? `${accentColor.replace(")", " / 6%)")}` : "transparent",
                  }}
                >
                  <div className="w-6 flex justify-center shrink-0">
                    <RankIcon rank={i + 1} />
                  </div>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white shrink-0"
                    style={{ background: `linear-gradient(135deg, ${p.avatar_color}, oklch(0.3 0.2 265))` }}
                  >
                    {p.username[0].toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-foreground truncate">{p.username}</p>
                      {isMe && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
                          style={{ background: `${accentColor.replace(")", " / 20%)")}`, color: accentColor }}>
                          YOU
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{p.title} · Streak {p.streak}d</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 justify-end">
                      <Zap className="size-3" style={{ color: accentColor }} />
                      <span className="text-sm font-black" style={{ color: accentColor, fontFamily: "Orbitron, sans-serif" }}>
                        {p.total_xp.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Lv {p.level}</p>
                  </div>
                </div>
              )
            })
          )
        ) : (
          snakeScores.length === 0 ? (
            <div className="py-16 text-center text-muted-foreground">
              <Trophy className="size-12 mx-auto mb-4 opacity-30" />
              <p className="font-semibold">No scores yet</p>
              <p className="text-sm mt-1">Play Snake to be first on the board!</p>
            </div>
          ) : (
            snakeScores.map((s, i) => (
              <div
                key={`${s.player_name}-${i}`}
                className="flex items-center gap-4 px-4 py-3"
                style={{ borderBottom: i < snakeScores.length - 1 ? "1px solid oklch(1 0 0 / 6%)" : "none" }}
              >
                <div className="w-6 flex justify-center shrink-0">
                  <RankIcon rank={i + 1} />
                </div>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white shrink-0"
                  style={{ background: "linear-gradient(135deg, oklch(0.72 0.18 155), oklch(0.3 0.2 155))" }}
                >
                  {(s.player_name || "?")[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">{s.player_name || "Anonymous"}</p>
                  <p className="text-xs text-muted-foreground">{new Date(s.achieved_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black" style={{ color: "oklch(0.72 0.18 155)", fontFamily: "Orbitron, sans-serif" }}>
                    {s.score.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">pts</p>
                </div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  )
}
