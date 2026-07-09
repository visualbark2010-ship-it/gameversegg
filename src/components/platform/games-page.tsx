import { useEffect, useState } from "react"
import { Search, Gamepad2, Star, Users, Play } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useSiteSettings } from "@/components/site-settings"
import { SnakeGame } from "@/components/snake-game"

type PlatformPage = "dashboard" | "games" | "leaderboard" | "achievements" | "profile"

interface GamesPageProps {
  onNavigate: (page: PlatformPage) => void
}

interface Game {
  id: string
  name: string
  slug: string
  category: string
  description: string | null
  emoji: string
  color: string
  rating: number
  player_count: number
}

const CATEGORIES = ["All", "Arcade", "Puzzle", "Action", "Racing", "Strategy", "Board", "RPG"]

export function GamesPage({ onNavigate: _ }: GamesPageProps) {
  const { settings } = useSiteSettings()
  const [games, setGames] = useState<Game[]>([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [playingSlug, setPlayingSlug] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const accentColor = settings.accentColor

  useEffect(() => {
    supabase
      .from("games")
      .select("id, name, slug, category, description, emoji, color, rating, player_count")
      .eq("is_active", true)
      .order("player_count", { ascending: false })
      .then(({ data }) => {
        if (data) setGames(data)
        setLoading(false)
      })
  }, [])

  const filtered = games.filter(g => {
    const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase()) ||
      (g.description ?? "").toLowerCase().includes(search.toLowerCase())
    const matchesCat = category === "All" || g.category === category
    return matchesSearch && matchesCat
  })

  if (playingSlug === "snake-classic") {
    return (
      <div className="p-4 sm:p-6 max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setPlayingSlug(null)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Games
          </button>
        </div>
        <SnakeGame />
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-black text-foreground mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>
          Game Library
        </h2>
        <p className="text-sm text-muted-foreground">Explore and play 100+ browser games</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search games…"
            className="w-full h-10 pl-10 pr-4 rounded-xl text-sm bg-transparent text-foreground outline-none"
            style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid oklch(1 0 0 / 12%)" }}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className="px-3 h-10 rounded-xl text-xs font-semibold whitespace-nowrap transition-all shrink-0"
              style={{
                background: category === c ? accentColor : "oklch(1 0 0 / 5%)",
                color: category === c ? "white" : "var(--muted-foreground)",
                border: `1px solid ${category === c ? accentColor : "oklch(1 0 0 / 12%)"}`,
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Games grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="rounded-xl h-40 animate-pulse" style={{ background: "oklch(1 0 0 / 5%)" }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Gamepad2 className="size-12 mx-auto mb-4 opacity-30" />
          <p>No games found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(g => (
            <button
              key={g.id}
              onClick={() => setPlayingSlug(g.slug)}
              className="rounded-xl p-4 text-left transition-all hover:scale-[1.03] active:scale-[0.98] group"
              style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid oklch(1 0 0 / 8%)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
                style={{ background: `${g.color.replace(")", " / 20%)")}`, border: `1px solid ${g.color.replace(")", " / 30%)")}` }}
              >
                {g.emoji}
              </div>
              <p className="text-sm font-bold text-foreground mb-1 truncate">{g.name}</p>
              <p className="text-xs text-muted-foreground mb-2">{g.category}</p>
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-0.5">
                  <Star className="size-2.5 fill-current" style={{ color: "oklch(0.78 0.18 65)" }} />
                  {g.rating}
                </span>
                <span>·</span>
                <span className="flex items-center gap-0.5">
                  <Users className="size-2.5" />
                  {g.player_count >= 1000 ? `${(g.player_count / 1000).toFixed(1)}k` : g.player_count}
                </span>
              </div>
              <div
                className="mt-3 w-full h-7 rounded-lg flex items-center justify-center text-xs font-semibold gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: g.color, color: "white" }}
              >
                <Play className="size-3" />
                Play
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Coming soon note */}
      <div
        className="mt-8 rounded-xl p-4 text-center"
        style={{ background: "oklch(1 0 0 / 3%)", border: "1px solid oklch(1 0 0 / 8%)" }}
      >
        <p className="text-sm text-muted-foreground">
          🎮 <span className="text-foreground font-medium">Snake Classic</span> is fully playable with a live backend.
          More games launching January 2027.
        </p>
      </div>
    </div>
  )
}
