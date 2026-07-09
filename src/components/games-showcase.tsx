import { useState } from "react"
import { Star, Users, X, Bell, MessageCircle, Lock, Zap, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"

const GAMES = [
  { id: "1", name: "Neon Blitz", category: "Arcade", rating: 4.8, players: "2.4k", color: "oklch(0.52 0.28 295)", emoji: "⚡", description: "Fast-paced arcade action with neon visuals and electrifying gameplay." },
  { id: "2", name: "Pixel Racer", category: "Racing", rating: 4.6, players: "1.8k", color: "oklch(0.58 0.22 258)", emoji: "🏎️", description: "Retro-style racing with modern mechanics and competitive leaderboards." },
  { id: "3", name: "Tower Rush", category: "Strategy", rating: 4.7, players: "3.1k", color: "oklch(0.69 0.15 210)", emoji: "🏰", description: "Build, defend, and conquer in this strategic tower defense experience." },
  { id: "4", name: "Chess Arena", category: "Board", rating: 4.9, players: "5.2k", color: "oklch(0.78 0.18 65)", emoji: "♟️", description: "Classic chess with ranked matchmaking and AI opponents." },
  { id: "5", name: "Sky Shooter", category: "Action", rating: 4.5, players: "2.7k", color: "oklch(0.65 0.25 320)", emoji: "🚀", description: "Take to the skies in this adrenaline-pumping space shooter." },
  { id: "6", name: "Speed Legends", category: "Racing", rating: 4.7, players: "1.5k", color: "oklch(0.72 0.18 155)", emoji: "🏁", description: "High-speed racing with stunts, boosts, and global tournaments." },
  { id: "7", name: "Mystic Quest", category: "RPG", rating: 4.8, players: "4.0k", color: "oklch(0.52 0.28 295)", emoji: "🧙", description: "Embark on an epic journey through magical realms and dungeons." },
  { id: "8", name: "Puzzle Lab", category: "Puzzle", rating: 4.9, players: "6.3k", color: "oklch(0.69 0.15 210)", emoji: "🧩", description: "Mind-bending puzzles that challenge your logic and creativity." },
  { id: "9", name: "Galaxy Strike", category: "Action", rating: 4.6, players: "1.9k", color: "oklch(0.58 0.22 258)", emoji: "🌌", description: "Defend the galaxy in this epic space shooter adventure." },
  { id: "10", name: "Snake Classic", category: "Arcade", rating: 4.4, players: "8.1k", color: "oklch(0.72 0.18 155)", emoji: "🐍", description: "The beloved classic reimagined with modern neon aesthetics." },
]

function GameCard({ game, onPlay, index }: { game: typeof GAMES[0]; onPlay: (game: typeof GAMES[0]) => void; index: number }) {
  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer relative card-zoom group"
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
        animationDelay: `${index * 50}ms`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = game.color.replace(")", " / 55%)")
        el.style.boxShadow = `0 0 35px ${game.color.replace(")", " / 30%)")}, 0 20px 50px -10px oklch(0 0 0 / 45%)`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = "var(--glass-border-color)"
        el.style.boxShadow = "none"
      }}
      onClick={() => onPlay(game)}
      data-reveal="up"
    >
      {/* Coming Soon badge — top left, more prominent */}
      <div
        className="absolute top-2 left-2 z-20 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg"
        style={{
          background: "linear-gradient(135deg, oklch(0.65 0.25 320 / 90%), oklch(0.55 0.28 310 / 90%))",
          border: "1px solid oklch(0.75 0.2 325 / 60%)",
          color: "white",
          boxShadow: "0 2px 8px oklch(0.65 0.25 320 / 40%)",
        }}
      >
        <Lock className="size-2.5" />
        Coming Soon
      </div>

      {/* Game artwork area */}
      <div
        className="card-inner h-28 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${game.color.replace(")", " / 25%)")}, ${game.color.replace(")", " / 8%)")})` }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, ${game.color.replace(")", " / 20%)")} 0px, transparent 1px, transparent 20px), repeating-linear-gradient(90deg, ${game.color.replace(")", " / 20%)")} 0px, transparent 1px, transparent 20px)`,
          }}
        />

        {/* Hover overlay with Coming Soon text */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
          style={{ background: `oklch(0 0 0 / 70%)` }}
        >
          <div className="text-center">
            <Lock className="size-5 mx-auto mb-1" style={{ color: game.color }} />
            <p className="text-[11px] font-black uppercase tracking-wider text-white">Coming Soon</p>
          </div>
        </div>

        <span className="text-4xl relative z-10 drop-shadow-lg">{game.emoji}</span>

        {/* Category badge */}
        <div
          className="absolute bottom-2 right-2 text-[10px] font-bold px-1.5 py-0.5 rounded"
          style={{ background: game.color.replace(")", " / 30%)"), color: "white", border: `1px solid ${game.color.replace(")", " / 50%)")}` }}
        >
          {game.category}
        </div>
      </div>

      {/* Game info */}
      <div className="p-3.5">
        <h3
          className="text-sm font-bold text-foreground truncate mb-1.5"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          {game.name}
        </h3>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className="size-3"
                style={{
                  fill: s <= Math.round(game.rating) ? "oklch(0.78 0.18 65)" : "transparent",
                  color: "oklch(0.78 0.18 65)",
                }}
              />
            ))}
            <span className="text-[10px] text-muted-foreground ml-1">{game.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Users className="size-3" />
            {game.players}
          </div>
        </div>

        {/* Coming Soon button */}
        <div
          className="w-full py-2 rounded-lg text-[11px] font-bold text-center flex items-center justify-center gap-1.5 transition-all duration-300 group-hover:gap-2"
          style={{
            background: `${game.color.replace(")", " / 12%)")}`,
            border: `1px solid ${game.color.replace(")", " / 30%)")}`,
            color: game.color,
          }}
        >
          <Lock className="size-3" />
          Coming Soon
        </div>
      </div>
    </div>
  )
}

function ComingSoonModal({ game, onClose }: { game: typeof GAMES[0]; onClose: () => void }) {
  return (
    <div
      className="rounded-3xl overflow-hidden max-w-lg w-full"
      style={{
        background: "oklch(0.07 0.025 265)",
        border: `1px solid ${game.color.replace(")", " / 35%)")}`,
        boxShadow: `0 0 80px ${game.color.replace(")", " / 20%)")}, 0 0 160px ${game.color.replace(")", " / 08%)")}, 0 25px 50px -12px oklch(0 0 0 / 60%)`,
      }}
    >
      {/* Top gradient bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-3xl"
        style={{ background: `linear-gradient(90deg, transparent, ${game.color}, transparent)` }}
      />

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-all hover:scale-110"
        style={{ background: "oklch(1 0 0 / 10%)", border: "1px solid oklch(1 0 0 / 20%)" }}
      >
        <X className="size-4" />
      </button>

      {/* Game artwork header */}
      <div
        className="h-48 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${game.color.replace(")", " / 30%)")}, ${game.color.replace(")", " / 10%)")})` }}
      >
        {/* Animated background pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, ${game.color.replace(")", " / 20%)")} 0px, transparent 1px, transparent 30px), repeating-linear-gradient(90deg, ${game.color.replace(")", " / 20%)")} 0px, transparent 1px, transparent 30px)`,
          }}
        />
        <span className="text-7xl relative z-10 drop-shadow-2xl">{game.emoji}</span>

        {/* Category badge */}
        <div
          className="absolute top-4 left-4 text-[11px] font-bold px-3 py-1 rounded-full"
          style={{ background: game.color.replace(")", " / 30%)"), color: "white", border: `1px solid ${game.color.replace(")", " / 50%)")}` }}
        >
          {game.category}
        </div>

        {/* Coming Soon badge */}
        <div
          className="absolute top-4 right-4 text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5"
          style={{ background: "oklch(0 0 0 / 60%)", border: "1px solid oklch(0.65 0.25 320 / 50%)" }}
        >
          <Lock className="size-3" style={{ color: "oklch(0.82 0.18 320)" }} />
          <span style={{ color: "oklch(0.85 0.15 320)" }}>Coming Soon</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="text-center mb-5">
          <h3
            className="text-2xl font-black text-white mb-1"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            {game.name}
          </h3>
          <div className="flex items-center justify-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className="size-4"
                style={{ fill: s <= Math.round(game.rating) ? "oklch(0.78 0.18 65)" : "transparent", color: "oklch(0.78 0.18 65)" }}
              />
            ))}
            <span className="text-sm text-white/50 ml-1">{game.rating}</span>
          </div>
          <p className="text-sm text-white/55 leading-relaxed">{game.description}</p>
        </div>

        {/* Pre-launch info */}
        <div
          className="rounded-2xl p-4 mb-5"
          style={{ background: `${game.color.replace(")", " / 8%)")}`, border: `1px solid ${game.color.replace(")", " / 20%)")}` }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: game.color.replace(")", " / 20%)"), border: `1px solid ${game.color.replace(")", " / 35%)")}` }}
            >
              <Zap className="size-5" style={{ color: game.color }} />
            </div>
            <div>
              <p className="text-sm font-bold text-white mb-0.5">Pre-Launch Status</p>
              <p className="text-xs text-white/50">
                This game is in active development and will be available when GameVerse officially launches.
              </p>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: "Wishlist", value: game.players, color: game.color },
            { label: "Rating", value: `${game.rating}★`, color: "oklch(0.78 0.18 65)" },
            { label: "Status", value: "Dev Build", color: "oklch(0.65 0.25 320)" },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="text-center rounded-xl p-2.5"
              style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid oklch(1 0 0 / 8%)" }}
            >
              <p className="text-sm font-black" style={{ color, fontFamily: "Orbitron, sans-serif" }}>{value}</p>
              <p className="text-[10px] text-white/35 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <Button
            className="flex-1 gap-2 h-11 font-bold text-white"
            style={{ background: game.color, boxShadow: `0 0 20px ${game.color.replace(")", " / 40%)")}` }}
            onClick={() => {
              onClose()
              document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            <Bell className="size-4" />
            Notify Me at Launch
          </Button>
          <Button
            variant="outline"
            className="flex-1 gap-2 h-11 font-semibold"
            style={{ borderColor: "oklch(1 0 0 / 15%)", color: "oklch(1 0 0 / 60%)" }}
            asChild
          >
            <a href="https://discord.gg/gameverse" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" />
              Join Discord
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

export function GamesShowcaseSection() {
  const [selectedGame, setSelectedGame] = useState<typeof GAMES[0] | null>(null)

  return (
    <section id="games" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10" data-reveal="up">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-purple">
            Game Library
          </p>
          <h2 className="section-title gradient-text-purple mb-3">Featured Games</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            Explore our upcoming collection — all games unlocked at official launch!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-6">
          {GAMES.map((game, index) => (
            <GameCard key={game.name} game={game} onPlay={setSelectedGame} index={index} />
          ))}
        </div>

        {/* "+90 more" card */}
        <div className="flex items-center justify-center" data-reveal="up">
          <div
            className="flex items-center gap-4 px-8 py-5 rounded-2xl transition-all duration-300 hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 10%), oklch(0.58 0.22 258 / 8%))",
              border: "1px solid oklch(0.52 0.28 295 / 30%)",
            }}
          >
            <div className="flex -space-x-2">
              {["⚡", "🏎️", "🧙", "🌌", "🧩"].map((e, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-base"
                  style={{ background: "oklch(0.52 0.28 295 / 20%)", border: "2px solid var(--background)" }}
                >
                  {e}
                </div>
              ))}
            </div>
            <div>
              <p className="font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                <span className="text-neon-purple">+90</span> more at launch
              </p>
              <p className="text-xs text-muted-foreground">Arcade · Puzzle · Strategy · Card · RPG · Action</p>
            </div>
            <Button
              size="sm"
              className="gap-1.5 shrink-0"
              style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
              onClick={() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Rocket className="size-4" /> Get Notified
            </Button>
          </div>
        </div>
      </div>

      {/* Game Detail Modal */}
      {selectedGame && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "oklch(0 0 0 / 88%)" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedGame(null)
          }}
        >
          <div className="relative max-w-lg w-full">
            <ComingSoonModal game={selectedGame} onClose={() => setSelectedGame(null)} />
          </div>
        </div>
      )}
    </section>
  )
}
