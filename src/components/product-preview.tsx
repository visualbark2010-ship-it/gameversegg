import { useState } from "react"
import {
  Home, User, Gamepad2, Bot, Users, Trophy,
  Star, Zap, Bell, Search, BarChart3, Award, MessageSquare,
  Grid3X3, TrendingUp, Medal,
} from "lucide-react"

const tabs = [
  {
    id: "home",
    label: "Home",
    icon: Home,
    preview: HomePreview,
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
    preview: ProfilePreview,
  },
  {
    id: "games",
    label: "Games",
    icon: Gamepad2,
    preview: GamesPreview,
  },
  {
    id: "ai",
    label: "AI",
    icon: Bot,
    preview: AIPreview,
  },
  {
    id: "community",
    label: "Communities",
    icon: Users,
    preview: CommunityPreview,
  },
  {
    id: "leaderboard",
    label: "Leaderboards",
    icon: Trophy,
    preview: LeaderboardPreview,
  },
]

function PreviewShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="w-full rounded-2xl overflow-hidden card-zoom"
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
        backdropFilter: "blur(16px)",
        boxShadow: "0 0 40px oklch(0.52 0.28 295 / 12%)",
        minHeight: "300px",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-4 py-2.5 border-b border-border"
        style={{ background: "oklch(0.52 0.28 295 / 6%)" }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-destructive opacity-60" />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "oklch(0.78 0.18 65 / 60%)" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: "oklch(0.72 0.18 155 / 60%)" }} />
        </div>
        <div className="flex-1 h-4 rounded text-[10px] flex items-center justify-center gap-1 font-mono text-muted-foreground/50"
          style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
          gameverse.gg
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function StatChip({ icon: Icon, value, label, color }: { icon: React.ElementType; value: string; label: string; color: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl" style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
      <Icon className="size-3.5" style={{ color }} />
      <span className="text-sm font-bold text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>{value}</span>
      <span className="text-[10px] text-muted-foreground">{label}</span>
    </div>
  )
}

function HomePreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm">Good evening,</p>
          <p className="text-foreground font-bold text-lg" style={{ fontFamily: "Orbitron, sans-serif" }}>GamerX_Pro</p>
        </div>
        <div className="flex gap-2">
          <Search className="size-4 text-muted-foreground" />
          <Bell className="size-4 text-muted-foreground" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <StatChip icon={Zap} value="42" label="Level" color="oklch(0.52 0.28 295)" />
        <StatChip icon={Star} value="8,240" label="XP" color="oklch(0.78 0.18 65)" />
        <StatChip icon={Award} value="18" label="Badges" color="oklch(0.69 0.15 210)" />
      </div>
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Continue Playing</p>
        <div className="space-y-2">
          {["Neon Blitz", "Pixel Racer", "Tower Rush"].map((game, i) => (
            <div key={game} className="flex items-center gap-3 p-2.5 rounded-xl" style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: ["oklch(0.52 0.28 295 / 20%)", "oklch(0.58 0.22 258 / 20%)", "oklch(0.69 0.15 210 / 20%)"][i] }}>
                <Gamepad2 className="size-4" style={{ color: ["oklch(0.52 0.28 295)", "oklch(0.58 0.22 258)", "oklch(0.69 0.15 210)"][i] }} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{game}</p>
                <p className="text-[10px] text-muted-foreground">{["8h played", "3h played", "12h played"][i]}</p>
              </div>
              <div className="text-xs px-2 py-1 rounded-lg font-medium" style={{ background: "oklch(0.52 0.28 295)", color: "white" }}>Play</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProfilePreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white"
          style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.58 0.22 258))" }}>
          GX
        </div>
        <div>
          <p className="font-bold text-foreground text-lg" style={{ fontFamily: "Orbitron, sans-serif" }}>GamerX_Pro</p>
          <p className="text-sm text-neon-purple">Founding Member</p>
          <p className="text-xs text-muted-foreground mt-0.5">Joined Jan 2027</p>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {[["Games", "47"], ["Level", "42"], ["Friends", "128"], ["Badges", "18"]].map(([l, v]) => (
          <div key={l} className="text-center p-2 rounded-xl" style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
            <p className="text-sm font-bold text-foreground">{v}</p>
            <p className="text-[10px] text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Recent Badges</p>
        <div className="flex gap-2 flex-wrap">
          {[["oklch(0.52 0.28 295)", "Speedster"], ["oklch(0.78 0.18 65)", "Gold Rush"], ["oklch(0.69 0.15 210)", "Explorer"], ["oklch(0.65 0.25 320)", "Social"]].map(([c, l]) => (
            <div key={l} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium"
              style={{ background: `${c.replace(")", " / 15%)")}`, border: `1px solid ${c.replace(")", " / 35%)")}`, color: c }}>
              <Award className="size-3" /> {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function GamesPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-muted-foreground"
          style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
          <Search className="size-3.5" /> Search games...
        </div>
        <Grid3X3 className="size-5 text-muted-foreground" />
      </div>
      <div className="flex gap-2 overflow-hidden">
        {["All", "Arcade", "Puzzle", "Strategy", "Card"].map((cat, i) => (
          <div key={cat} className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-medium shrink-0"
            style={i === 0 ? { background: "oklch(0.52 0.28 295)", color: "white" } : { background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)", color: "oklch(0.62 0.03 265)" }}>
            {cat}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { name: "Neon Blitz", cat: "Arcade", rating: 4.8, color: "oklch(0.52 0.28 295)" },
          { name: "Pixel Racer", cat: "Racing", rating: 4.6, color: "oklch(0.58 0.22 258)" },
          { name: "Tower Rush", cat: "Strategy", rating: 4.7, color: "oklch(0.69 0.15 210)" },
          { name: "Card Clash", cat: "Card", rating: 4.5, color: "oklch(0.65 0.25 320)" },
          { name: "Cube Drop", cat: "Puzzle", rating: 4.9, color: "oklch(0.78 0.18 65)" },
          { name: "Grid Wars", cat: "Strategy", rating: 4.4, color: "oklch(0.72 0.18 155)" },
        ].map((game) => (
          <div key={game.name} className="rounded-xl overflow-hidden" style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
            <div className="h-12 flex items-center justify-center" style={{ background: `${game.color.replace(")", " / 20%)")}` }}>
              <Gamepad2 className="size-5" style={{ color: game.color }} />
            </div>
            <div className="p-2">
              <p className="text-xs font-semibold text-foreground truncate">{game.name}</p>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-[10px] text-muted-foreground">{game.cat}</span>
                <span className="text-[10px] font-bold flex items-center gap-0.5" style={{ color: "oklch(0.78 0.18 65)" }}>
                  <Star className="size-2.5 fill-current" />{game.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AIPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "oklch(0.69 0.15 210 / 20%)", border: "1px solid oklch(0.69 0.15 210 / 40%)" }}>
          <Bot className="size-5 text-neon-cyan" />
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">GameVerse AI</p>
          <p className="text-[10px] text-neon-cyan">Always online</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="px-3 py-2.5 rounded-xl text-sm text-foreground max-w-xs"
          style={{ background: "oklch(0.69 0.15 210 / 12%)", border: "1px solid oklch(0.69 0.15 210 / 25%)" }}>
          Based on your recent play history, I think you'd love <span className="text-neon-cyan font-semibold">Neon Blitz</span> — fast-paced arcade with leaderboards!
        </div>
        <div className="px-3 py-2.5 rounded-xl text-sm text-foreground max-w-xs ml-auto text-right"
          style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
          Suggest some strategy games I haven't tried?
        </div>
        <div className="px-3 py-2.5 rounded-xl text-sm text-foreground max-w-xs"
          style={{ background: "oklch(0.69 0.15 210 / 12%)", border: "1px solid oklch(0.69 0.15 210 / 25%)" }}>
          Sure! Try <span className="text-neon-cyan font-semibold">Tower Rush</span> and <span className="text-neon-cyan font-semibold">Grid Wars</span> — both match your style 🎮
        </div>
      </div>
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl"
        style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
        <input className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground/50" placeholder="Ask AI anything..." readOnly />
        <Bot className="size-4 text-neon-cyan" />
      </div>
    </div>
  )
}

function CommunityPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>Communities</p>
        <span className="text-xs text-neon-purple font-medium">+ Join</span>
      </div>
      <div className="space-y-2.5">
        {[
          { name: "Speedrun Central", members: "4.2k", color: "oklch(0.52 0.28 295)", active: true },
          { name: "Arcade Legends", members: "2.8k", color: "oklch(0.58 0.22 258)", active: false },
          { name: "Puzzle Masters", members: "1.9k", color: "oklch(0.69 0.15 210)", active: false },
        ].map((c) => (
          <div key={c.name} className="flex items-center gap-3 p-3 rounded-xl"
            style={{ background: c.active ? `${c.color.replace(")", " / 12%)")}` : "var(--glass-surface)", border: `1px solid ${c.active ? c.color.replace(")", " / 30%)") : "var(--glass-border-color)"}` }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: c.color.replace(")", " / 20%)") }}>
              <Users className="size-4" style={{ color: c.color }} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">{c.name}</p>
              <p className="text-[10px] text-muted-foreground">{c.members} members</p>
            </div>
            <MessageSquare className="size-4 text-muted-foreground" />
          </div>
        ))}
      </div>
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Recent Post</p>
        <div className="p-3 rounded-xl" style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-neon-purple/20 flex items-center justify-center text-[10px] font-bold text-neon-purple">S</div>
            <span className="text-xs font-semibold text-foreground">SpeedRun_King</span>
            <span className="text-[10px] text-muted-foreground ml-auto">2m ago</span>
          </div>
          <p className="text-xs text-muted-foreground">Just broke the Neon Blitz world record! 🏆 4,280 points!</p>
        </div>
      </div>
    </div>
  )
}

function LeaderboardPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>Global Ranks</p>
        <TrendingUp className="size-4 text-neon-cyan" />
      </div>
      <div className="flex gap-2">
        {["Global", "Friends", "Weekly"].map((t, i) => (
          <div key={t} className="text-xs px-3 py-1.5 rounded-full font-medium"
            style={i === 0 ? { background: "oklch(0.52 0.28 295)", color: "white" } : { background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)", color: "oklch(0.62 0.03 265)" }}>
            {t}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {[
          { rank: 1, name: "SpeedRun_King", score: "128,400", color: "oklch(0.78 0.18 65)", icon: "🥇" },
          { rank: 2, name: "NitroAce", score: "118,200", color: "oklch(0.72 0 0)", icon: "🥈" },
          { rank: 3, name: "BladeX_99", score: "109,750", color: "oklch(0.65 0.15 50)", icon: "🥉" },
          { rank: 4, name: "GamerX_Pro", score: "98,500", color: "oklch(0.52 0.28 295)", icon: null, isUser: true },
          { rank: 5, name: "PixelHunter", score: "87,200", color: "oklch(0.62 0.03 265)", icon: null },
        ].map((entry) => (
          <div key={entry.rank}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
            style={entry.isUser ? { background: "oklch(0.52 0.28 295 / 15%)", border: "1px solid oklch(0.52 0.28 295 / 40%)" } : { background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}>
            <span className="text-sm w-5 text-center">{entry.icon || `#${entry.rank}`}</span>
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
              style={{ background: entry.color }}>
              {entry.name[0]}
            </div>
            <span className="flex-1 text-sm font-medium text-foreground">{entry.name}</span>
            <div className="flex items-center gap-1">
              <BarChart3 className="size-3 text-muted-foreground" />
              <span className="text-xs font-bold tabular-nums" style={{ color: entry.isUser ? "oklch(0.52 0.28 295)" : "oklch(0.62 0.03 265)" }}>{entry.score}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Medal className="size-3.5 text-neon-cyan" />
        <span>Your rank: <span className="text-foreground font-semibold">#4 Global</span></span>
      </div>
    </div>
  )
}

export function ProductPreviewSection() {
  const [active, setActive] = useState("home")
  const ActivePreview = tabs.find(t => t.id === active)?.preview ?? HomePreview

  return (
    <section id="preview" className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-pink" style={{ color: "oklch(0.65 0.25 320)" }}>
            See It in Action
          </p>
          <h2 className="section-title gradient-text-purple mb-3">Product Preview</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            A look inside GameVerse before it launches. Explore every section of the platform.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105"
                style={isActive ? {
                  background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 25%), oklch(0.58 0.22 258 / 15%))",
                  border: "1px solid oklch(0.52 0.28 295 / 50%)",
                  color: "oklch(0.52 0.28 295)",
                  boxShadow: "0 0 16px oklch(0.52 0.28 295 / 15%)",
                } : {
                  background: "var(--glass-surface)",
                  border: "1px solid var(--glass-border-color)",
                  color: "oklch(0.62 0.03 265)",
                }}
              >
                <Icon className="size-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Preview panel */}
        <PreviewShell>
          <ActivePreview />
        </PreviewShell>
      </div>
    </section>
  )
}
