import {
  Gamepad2, Grid3X3, Search, Heart, Clock, Star,
  MessageSquare, Users, UserPlus, Users2, FileText, ThumbsUp, Hash,
  Trophy, Zap, Award, Medal, BarChart3, CalendarDays, Swords,
  Bot, Lightbulb, PenTool, Sparkles, Network,
  UserCircle, Palette, Layers, ImageIcon, Badge,
  Smartphone, Monitor, Mic, Cloud, Laptop,
} from "lucide-react"

const categories = [
  {
    label: "Gaming",
    color: "oklch(0.52 0.28 295)",
    bg: "oklch(0.52 0.28 295 / 10%)",
    border: "oklch(0.52 0.28 295 / 30%)",
    items: [
      { icon: Gamepad2, label: "100+ Browser Games" },
      { icon: Grid3X3, label: "Categories" },
      { icon: Search, label: "Search" },
      { icon: Heart, label: "Favorites" },
      { icon: Clock, label: "Recently Played" },
      { icon: Star, label: "Ratings & Reviews" },
    ],
  },
  {
    label: "Social",
    color: "oklch(0.58 0.22 258)",
    bg: "oklch(0.58 0.22 258 / 10%)",
    border: "oklch(0.58 0.22 258 / 30%)",
    items: [
      { icon: UserCircle, label: "Gamer Profiles" },
      { icon: Users, label: "Communities" },
      { icon: UserPlus, label: "Friends" },
      { icon: Users2, label: "Followers" },
      { icon: FileText, label: "Posts" },
      { icon: ThumbsUp, label: "Reactions" },
      { icon: MessageSquare, label: "Chat" },
      { icon: Hash, label: "Comments" },
    ],
  },
  {
    label: "Competitive",
    color: "oklch(0.78 0.18 65)",
    bg: "oklch(0.78 0.18 65 / 10%)",
    border: "oklch(0.78 0.18 65 / 30%)",
    items: [
      { icon: Zap, label: "XP System" },
      { icon: Trophy, label: "Levels" },
      { icon: Award, label: "Achievements" },
      { icon: Medal, label: "Badges" },
      { icon: BarChart3, label: "Leaderboards" },
      { icon: CalendarDays, label: "Events" },
      { icon: Swords, label: "Tournaments" },
    ],
  },
  {
    label: "AI",
    color: "oklch(0.69 0.15 210)",
    bg: "oklch(0.69 0.15 210 / 10%)",
    border: "oklch(0.69 0.15 210 / 30%)",
    items: [
      { icon: Bot, label: "AI Recommendations" },
      { icon: Lightbulb, label: "AI Game Ideas" },
      { icon: PenTool, label: "AI Bio Generator" },
      { icon: Sparkles, label: "AI Assistant" },
      { icon: Network, label: "AI Suggestions" },
    ],
  },
  {
    label: "Personalization",
    color: "oklch(0.65 0.25 320)",
    bg: "oklch(0.65 0.25 320 / 10%)",
    border: "oklch(0.65 0.25 320 / 30%)",
    items: [
      { icon: UserCircle, label: "Animated Profile" },
      { icon: Palette, label: "Themes" },
      { icon: Layers, label: "Borders" },
      { icon: ImageIcon, label: "Banners & Avatars" },
      { icon: Badge, label: "Custom Badges" },
    ],
  },
  {
    label: "Future",
    color: "oklch(0.72 0.18 155)",
    bg: "oklch(0.72 0.18 155 / 10%)",
    border: "oklch(0.72 0.18 155 / 30%)",
    items: [
      { icon: Smartphone, label: "Mobile App" },
      { icon: Monitor, label: "Desktop App" },
      { icon: Mic, label: "Voice Chat" },
      { icon: Cloud, label: "Cloud Saves" },
      { icon: Laptop, label: "Cross Platform" },
    ],
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-blue">
            Built for Gamers
          </p>
          <h2 className="section-title gradient-text-purple mb-3">
            Everything You'll Get
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            A complete gaming platform built from the ground up. Here's everything launching with GameVerse.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.label}
              className="rounded-2xl p-5 flex flex-col gap-4 glass-zoom-card"
              style={{
                background: cat.bg,
                border: `1px solid ${cat.border}`,
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-2">
                <div
                  className="w-1.5 h-5 rounded-full"
                  style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
                />
                <h3
                  className="text-sm font-black tracking-wider"
                  style={{ fontFamily: "Orbitron, sans-serif", color: cat.color }}
                >
                  {cat.label}
                </h3>
              </div>

              {/* Feature items */}
              <div className="flex flex-wrap gap-2">
                {cat.items.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-1.5 text-sm text-muted-foreground px-2.5 py-1.5 rounded-lg transition-transform duration-300 hover:scale-105"
                    style={{
                      background: "var(--glass-surface)",
                      border: "1px solid var(--glass-border-color)",
                    }}
                  >
                    <Icon className="size-3.5 shrink-0 feature-icon" style={{ color: cat.color }} />
                    <span className="text-xs font-medium text-foreground">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
