import { Trophy, Medal, Crown, Flame, ArrowUp, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const LEADERBOARD_DATA = [
  { rank: 1, name: "GamerX", xp: 152340, wins: 892, streak: 12, change: "up", avatar: "GX", color: "oklch(0.78 0.18 65)" },
  { rank: 2, name: "BlazeFury", xp: 148200, wins: 854, streak: 8, change: "up", avatar: "BF", color: "oklch(0.52 0.28 295)" },
  { rank: 3, name: "AlphaStrike", xp: 145600, wins: 821, streak: 5, change: "same", avatar: "AS", color: "oklch(0.69 0.15 210)" },
  { rank: 4, name: "NeonRacer", xp: 142100, wins: 798, streak: 3, change: "up", avatar: "NR", color: "oklch(0.58 0.22 258)" },
  { rank: 5, name: "ShadowKing", xp: 139800, wins: 776, streak: 15, change: "up", avatar: "SK", color: "oklch(0.65 0.25 320)" },
  { rank: 6, name: "PixelHero", xp: 136500, wins: 754, streak: 0, change: "down", avatar: "PH", color: "oklch(0.72 0.18 155)" },
  { rank: 7, name: "ThunderBolt", xp: 134200, wins: 732, streak: 4, change: "up", avatar: "TB", color: "oklch(0.62 0.2 35)" },
  { rank: 8, name: "VortexMaster", xp: 131900, wins: 710, streak: 2, change: "same", avatar: "VM", color: "oklch(0.55 0.22 260)" },
]

function LeaderboardRow({ player }: { player: typeof LEADERBOARD_DATA[0] }) {
  const isTopThree = player.rank <= 3
  const rankIcons = [Crown, Medal, Medal]

  return (
    <div
      className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:-translate-x-1`}
      style={{
        background: isTopThree
          ? `linear-gradient(135deg, ${player.color.replace(")", " / 12%)")}, oklch(1 0 0 / 3%))`
          : "var(--glass-surface)",
        border: `1px solid ${isTopThree ? player.color.replace(")", " / 30%)") : "var(--glass-border-color)"}`,
      }}
    >
      {/* Rank */}
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
          isTopThree ? "" : ""
        }`}
        style={{
          background: isTopThree ? player.color.replace(")", " / 20%)") : "oklch(1 0 0 / 5%)",
          border: isTopThree ? `2px solid ${player.color}` : "1px solid var(--glass-border-color)",
        }}
      >
        {isTopThree ? (
          (() => {
            const Icon = rankIcons[player.rank - 1]
            return <Icon className="size-5" style={{ color: player.color }} />
          })()
        ) : (
          <span className="text-sm font-bold text-muted-foreground">{player.rank}</span>
        )}
      </div>

      {/* Avatar + Name */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
        style={{ background: player.color }}
      >
        {player.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-foreground truncate">{player.name}</p>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <span>{player.wins} W</span>
          {player.streak > 0 && (
            <>
              <span className="text-neon-orange">|</span>
              <span className="flex items-center gap-0.5 text-neon-orange">
                <Flame className="size-3" />
                {player.streak} streak
              </span>
            </>
          )}
        </div>
      </div>

      {/* XP */}
      <div className="text-right shrink-0">
        <p className="text-sm font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
          {player.xp.toLocaleString()}
        </p>
        <p className="text-[10px] text-muted-foreground">XP</p>
      </div>

      {/* Change indicator */}
      <div className="w-5 h-5 flex items-center justify-center shrink-0">
        {player.change === "up" && <ArrowUp className="size-3.5 text-emerald-500" />}
        {player.change === "down" && <ArrowUp className="size-3.5 text-red-500 rotate-180" />}
      </div>
    </div>
  )
}

export function LeaderboardSection() {
  return (
    <section id="leaderboards" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Info + filters */}
          <div>
            <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-gold">
              Top Players
            </p>
            <h2 className="section-title gradient-text-gold mb-3">Global Leaderboard</h2>
            <p className="text-muted-foreground mb-8">
              Compete for the top spot. Climb the ranks, earn XP, and etch your name in gaming history.
            </p>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { label: "Daily", active: false },
                { label: "Weekly", active: true },
                { label: "All Time", active: false },
              ].map((tab) => (
                <button
                  key={tab.label}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    tab.active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  style={{
                    background: tab.active ? "var(--glass-surface)" : "transparent",
                    border: tab.active ? "1px solid oklch(0.78 0.18 65 / 40%)" : "1px solid transparent",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              className="rounded-2xl p-5"
              style={{
                background: "linear-gradient(135deg, oklch(0.78 0.18 65 / 10%), oklch(0.52 0.28 295 / 5%))",
                border: "1px solid oklch(0.78 0.18 65 / 30%)",
              }}
            >
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Your Rank</p>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: "oklch(0.78 0.18 65 / 15%)",
                    border: "1px solid oklch(0.78 0.18 65 / 30%)",
                  }}
                >
                  <span className="text-xl font-black" style={{ color: "oklch(0.78 0.18 65)" }}>
                    #42
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">YourPosition</p>
                  <p className="text-xs text-muted-foreground">24,500 XP to reach Top 10</p>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              variant="outline"
              className="gap-2 font-semibold mt-6 border-neon-gold/40 text-neon-gold hover:bg-neon-gold/10"
              onClick={() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Trophy className="size-5" />
              Start Climbing
              <ChevronRight className="size-4" />
            </Button>
          </div>

          {/* Right: Leaderboard */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <div
              className="px-5 py-3 border-b border-border flex items-center gap-2"
              style={{ background: "oklch(1 0 0 / 3%)" }}
            >
              <Trophy className="size-4 text-neon-gold" />
              <span className="text-sm font-semibold text-foreground">This Week</span>
              <span className="ml-auto text-xs text-muted-foreground">Updated live</span>
            </div>
            <div className="p-3 space-y-2">
              {LEADERBOARD_DATA.map((player) => (
                <LeaderboardRow key={player.name} player={player} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
