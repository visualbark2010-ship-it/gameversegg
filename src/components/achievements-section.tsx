import { Trophy, Star, Zap, Globe, Crown, Target, Medal, Award, Sparkles } from "lucide-react"

const BADGES = [
  {
    id: "founder",
    name: "Founding Member",
    desc: "Joined before launch",
    icon: Crown,
    color: "oklch(0.78 0.18 65)",
    rarity: "Legendary",
    earned: true,
  },
  {
    id: "100wins",
    name: "Century Club",
    desc: "Won 100 games",
    icon: Trophy,
    color: "oklch(0.52 0.28 295)",
    rarity: "Epic",
    earned: true,
  },
  {
    id: "explorer",
    name: "Galaxy Explorer",
    desc: "Played 50 unique games",
    icon: Globe,
    color: "oklch(0.69 0.15 210)",
    rarity: "Rare",
    earned: true,
  },
  {
    id: "speed",
    name: "Speed Demon",
    desc: "10 speedrun records",
    icon: Zap,
    color: "oklch(0.58 0.22 258)",
    rarity: "Epic",
    earned: true,
  },
  {
    id: "legend",
    name: "Legend Status",
    desc: "Top 10 on any leaderboard",
    icon: Star,
    color: "oklch(0.65 0.25 320)",
    rarity: "Legendary",
    earned: false,
  },
  {
    id: "sharpshooter",
    name: "Sharpshooter",
    desc: "95% accuracy in 10 matches",
    icon: Target,
    color: "oklch(0.72 0.18 155)",
    rarity: "Rare",
    earned: false,
  },
  {
    id: "streak",
    name: "Unstoppable",
    desc: "20 win streak",
    icon: Medal,
    color: "oklch(0.62 0.2 35)",
    rarity: "Epic",
    earned: false,
  },
  {
    id: "completionist",
    name: "Completionist",
    desc: "100% all achievements",
    icon: Award,
    color: "oklch(0.78 0.18 65)",
    rarity: "Mythic",
    earned: false,
  },
]

const RARITY_COLORS: Record<string, string> = {
  Common: "oklch(0.55 0.02 265)",
  Rare: "oklch(0.69 0.15 210)",
  Epic: "oklch(0.52 0.28 295)",
  Legendary: "oklch(0.78 0.18 65)",
  Mythic: "oklch(0.65 0.25 320)",
}

function BadgeCard({ badge }: { badge: typeof BADGES[0] }) {
  const Icon = badge.icon
  return (
    <div
      className={`relative rounded-2xl p-5 glass-zoom-card group ${
        !badge.earned && "opacity-50 grayscale"
      }`}
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
      }}
    >
      {badge.earned && (
        <div
          className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center"
          style={{ background: badge.color, boxShadow: `0 0 10px ${badge.color}` }}
        >
          <Sparkles className="size-3 text-white" />
        </div>
      )}

      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 mx-auto relative overflow-hidden transition-transform duration-300 group-hover:scale-110"
        style={{
          background: `${badge.color.replace(")", " / 15%)")}`,
          border: `2px solid ${badge.color.replace(")", " / 40%)")}`,
        }}
      >
        {badge.earned && (
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${badge.color.replace(")", " / 30%)")}, transparent)`,
            }}
          />
        )}
        <Icon className="size-7 relative z-10" style={{ color: badge.color }} />
      </div>

      <p className="text-sm font-bold text-center text-foreground mb-1">{badge.name}</p>
      <p className="text-xs text-center text-muted-foreground mb-3">{badge.desc}</p>

      <div
        className="text-[10px] font-bold text-center uppercase tracking-wider px-2.5 py-1 rounded-full mx-auto w-fit"
        style={{
          background: `${RARITY_COLORS[badge.rarity].replace(")", " / 15%)")}`,
          color: RARITY_COLORS[badge.rarity],
        }}
      >
        {badge.rarity}
      </div>
    </div>
  )
}

export function AchievementsSection() {
  const earnedCount = BADGES.filter((b) => b.earned).length

  return (
    <section id="achievements" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-gold">
            Collect Them All
          </p>
          <h2 className="section-title gradient-text-gold mb-3">Achievements & Badges</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            Earn badges by playing, winning, and exploring. Show off your status.
          </p>
        </div>

        <div className="flex items-center justify-center gap-6 mb-10">
          <div
            className="flex items-center gap-3 px-5 py-3 rounded-xl"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <Trophy className="size-5 text-neon-gold" />
            <div>
              <p className="text-2xl font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                {earnedCount}/{BADGES.length}
              </p>
              <p className="text-xs text-muted-foreground">Badges Earned</p>
            </div>
          </div>
          <div
            className="flex items-center gap-3 px-5 py-3 rounded-xl"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <Star className="size-5 text-neon-purple" />
            <div>
              <p className="text-2xl font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                2,450
              </p>
              <p className="text-xs text-muted-foreground">Total XP</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {BADGES.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </div>
      </div>
    </section>
  )
}
