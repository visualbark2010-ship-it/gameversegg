import { User, Calendar, MapPin, Gamepad2, Star, Users, Trophy, Settings, Edit3 } from "lucide-react"
import { Button } from "@/components/ui/button"

const BADGES = [
  { name: "Founder", icon: Trophy, color: "oklch(0.78 0.18 65)" },
  { name: "Explorer", icon: MapPin, color: "oklch(0.69 0.15 210)" },
  { name: "Victory", icon: Star, color: "oklch(0.52 0.28 295)" },
]

const FAVORITE_GAMES = [
  { name: "Neon Blitz", hours: 124, rating: 4.8, emoji: "⚡" },
  { name: "Tower Rush", hours: 89, rating: 4.7, emoji: "🏰" },
  { name: "Puzzle Lab", hours: 67, rating: 4.9, emoji: "🧩" },
  { name: "Pixel Racer", hours: 45, rating: 4.6, emoji: "🏎️" },
]

const STATS = [
  { label: "Games Played", value: "342" },
  { label: "Wins", value: "287" },
  { label: "Win Rate", value: "83.9%" },
  { label: "Hours", value: "1,250" },
]

export function UserProfileSection() {
  return (
    <section id="profile" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-pink">
            Your Identity
          </p>
          <h2 className="section-title gradient-text-pink mb-3">Player Profile</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            Customize your profile, showcase achievements, and build your gaming identity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid var(--glass-border-color)",
              }}
            >
              {/* Banner */}
              <div
                className="h-32 relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, oklch(0.65 0.25 320 / 40%), oklch(0.52 0.28 295 / 30%))",
                }}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `repeating-linear-gradient(90deg, oklch(1 0 0 / 10%) 0px, transparent 1px, transparent 40px)`,
                  }}
                />
              </div>

              {/* Avatar + Info */}
              <div className="px-6 pb-6 -mt-14 relative">
                <div className="flex items-end gap-4 mb-4">
                  <div
                    className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-black text-white border-4 relative overflow-hidden"
                    style={{
                      background: "linear-gradient(135deg, oklch(0.65 0.25 320), oklch(0.52 0.28 295))",
                      borderColor: "var(--background)",
                    }}
                  >
                    NX
                    <button
                      className="absolute bottom-1 right-1 w-6 h-6 rounded-lg flex items-center justify-center"
                      style={{ background: "oklch(1 0 0 / 15%)" }}
                    >
                      <Edit3 className="size-3 text-white" />
                    </button>
                  </div>
                  <div className="flex-1 min-w-0 pb-2">
                    <h3 className="text-xl font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                      NeonX
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="size-3" />
                        @neonx
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" />
                        United States
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        Joined Dec 2024
                      </span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="gap-1.5 shrink-0">
                    <Settings className="size-3.5" />
                    Edit
                  </Button>
                </div>

                {/* Bio */}
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  Arcade enthusiast and speedrunner. I chase high scores in Neon Blitz and build empires in Tower Rush.
                  Always down for a friendly match. Let's game!
                </p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {BADGES.map((badge) => {
                    const Icon = badge.icon
                    return (
                      <div
                        key={badge.name}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          background: badge.color.replace(")", " / 15%)"),
                          color: badge.color,
                          border: `1px solid ${badge.color.replace(")", " / 30%)")}`,
                        }}
                      >
                        <Icon className="size-3" />
                        {badge.name}
                      </div>
                    )
                  })}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-3">
                  {STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="text-center p-3 rounded-xl"
                      style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid var(--glass-border-color)" }}
                    >
                      <p className="text-lg font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                        {stat.value}
                      </p>
                      <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Favorite Games + Followers */}
          <div className="space-y-6">
            {/* Favorite Games */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid var(--glass-border-color)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Gamepad2 className="size-4 text-neon-pink" />
                <span className="text-sm font-semibold text-foreground">Favorite Games</span>
              </div>
              <div className="space-y-2.5">
                {FAVORITE_GAMES.map((game) => (
                  <div
                    key={game.name}
                    className="flex items-center gap-3 p-2.5 rounded-xl transition-all hover:-translate-x-0.5"
                    style={{ background: "oklch(1 0 0 / 5%)" }}
                  >
                    <span className="text-lg">{game.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">{game.name}</p>
                      <p className="text-[10px] text-muted-foreground">{game.hours}h played</p>
                    </div>
                    <div className="flex items-center gap-0.5 text-[10px] text-neon-gold">
                      <Star className="size-3 fill-current" />
                      {game.rating}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Followers */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid var(--glass-border-color)",
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Users className="size-4 text-neon-blue" />
                <span className="text-sm font-semibold text-foreground">Community</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-xl font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                    1,284
                  </p>
                  <p className="text-[10px] text-muted-foreground">Followers</p>
                </div>
                <div className="w-px h-10 bg-border" />
                <div className="text-center">
                  <p className="text-xl font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                    89
                  </p>
                  <p className="text-[10px] text-muted-foreground">Following</p>
                </div>
              </div>
              <div className="flex -space-x-2 mt-4 justify-center">
                {["BF", "AS", "NR", "SK", "PH"].map((avatar, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2"
                    style={{
                      background: ["oklch(0.52 0.28 295)", "oklch(0.69 0.15 210)", "oklch(0.58 0.22 258)", "oklch(0.65 0.25 320)", "oklch(0.72 0.18 155)"][i],
                      borderColor: "var(--background)",
                    }}
                  >
                    {avatar}
                  </div>
                ))}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border-2"
                  style={{ borderColor: "var(--glass-border-color)", background: "oklch(1 0 0 / 5%)" }}
                >
                  +99
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
