import { useState, useEffect } from "react"
import {
  Gamepad2,
  Plus,
  ChevronUp,
  ChevronDown,
  Filter,
  X,
  Send,
  Lock,
  Sparkles,
} from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type GameCategory = "arcade" | "puzzle" | "strategy" | "action" | "adventure" | "sports" | "racing" | "card_board" | "trivia" | "multiplayer" | "other"

interface GameRequest {
  id: string
  user_id: string
  game_name: string
  category: GameCategory
  reason: string | null
  votes: number
  created_at: string
}

const CATEGORY_CONFIG: Record<GameCategory, { label: string; color: string; emoji: string }> = {
  arcade: { label: "Arcade", color: "oklch(0.52 0.28 295)", emoji: "👾" },
  puzzle: { label: "Puzzle", color: "oklch(0.69 0.15 210)", emoji: "🧩" },
  strategy: { label: "Strategy", color: "oklch(0.58 0.22 258)", emoji: "🎯" },
  action: { label: "Action", color: "oklch(0.62 0.22 25)", emoji: "⚔️" },
  adventure: { label: "Adventure", color: "oklch(0.72 0.18 155)", emoji: "🗺️" },
  sports: { label: "Sports", color: "oklch(0.72 0.18 100)", emoji: "⚽" },
  racing: { label: "Racing", color: "oklch(0.72 0.19 50)", emoji: "🏎️" },
  card_board: { label: "Card & Board", color: "oklch(0.65 0.25 320)", emoji: "🃏" },
  trivia: { label: "Trivia", color: "oklch(0.78 0.18 65)", emoji: "❓" },
  multiplayer: { label: "Multiplayer", color: "oklch(0.55 0.22 280)", emoji: "👥" },
  other: { label: "Other", color: "oklch(0.5 0.02 260)", emoji: "🎮" },
}

function GameRequestCard({
  request,
  hasVoted,
  onVote,
  canVote,
}: {
  request: GameRequest
  hasVoted: boolean
  onVote: () => void
  canVote: boolean
}) {
  const config = CATEGORY_CONFIG[request.category]

  return (
    <div
      className="rounded-xl p-4 transition-all"
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
      }}
    >
      <div className="flex items-start gap-3">
        {/* Category emoji */}
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
          style={{
            background: config.color.replace(")", " / 15%)"),
            border: `1px solid ${config.color.replace(")", " / 25%)")}`,
          }}
        >
          {config.emoji}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-foreground mb-1">
                {request.game_name}
              </h4>
              <div
                className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold"
                style={{
                  background: config.color.replace(")", " / 12%)"),
                  border: `1px solid ${config.color.replace(")", " / 20%)")}`,
                  color: config.color,
                }}
              >
                {config.label}
              </div>
            </div>

            {/* Vote button */}
            <button
              onClick={onVote}
              disabled={!canVote || hasVoted}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all disabled:opacity-50"
              style={{
                background: hasVoted
                  ? "oklch(0.72 0.18 155 / 12%)"
                  : "var(--glass-surface-hover)",
                border: `1px solid ${hasVoted ? "oklch(0.72 0.18 155 / 30%)" : "var(--glass-border-color)"}`,
              }}
            >
              <ChevronUp
                className="size-4"
                style={{ color: hasVoted ? "oklch(0.72 0.18 155)" : "var(--muted-foreground)" }}
              />
              <span
                className="text-xs font-bold tabular-nums"
                style={{ color: hasVoted ? "oklch(0.72 0.18 155)" : "var(--foreground)" }}
              >
                {request.votes}
              </span>
            </button>
          </div>

          {request.reason && (
            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
              {request.reason}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function SubmitGameRequestModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean
  onClose: () => void
  onSubmit: (name: string, category: GameCategory, reason: string) => void
}) {
  const [name, setName] = useState("")
  const [category, setCategory] = useState<GameCategory>("other")
  const [reason, setReason] = useState("")
  const [submitting, setSubmitting] = useState(false)

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setSubmitting(true)
    await onSubmit(name.trim(), category, reason.trim())
    setSubmitting(false)
    setName("")
    setCategory("other")
    setReason("")
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 90%)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden"
        style={{
          background: "var(--background)",
          border: "1px solid oklch(0.52 0.28 295 / 30%)",
          boxShadow: "0 0 60px oklch(0.52 0.28 295 / 15%)",
        }}
      >
        {/* Header */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{
            borderColor: "var(--glass-border-color)",
            background: "oklch(0.52 0.28 295 / 8%)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "oklch(0.52 0.28 295 / 15%)",
                border: "1px solid oklch(0.52 0.28 295 / 30%)",
              }}
            >
              <Gamepad2 className="size-4 text-neon-purple" />
            </div>
            <h3
              className="text-base font-bold text-foreground"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Request a Game
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="size-4 text-muted-foreground" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Game name */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-foreground">Game Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Tetris, Pong, Snake..."
              required
              className="bg-transparent"
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-foreground">Category</Label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.entries(CATEGORY_CONFIG) as [GameCategory, typeof CATEGORY_CONFIG[GameCategory]][]).map(([key, config]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategory(key)}
                  className="flex items-center gap-1.5 px-2 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: category === key ? config.color.replace(")", " / 15%)") : "var(--glass-surface)",
                    border: `1px solid ${category === key ? config.color.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
                    color: category === key ? config.color : "var(--muted-foreground)",
                  }}
                >
                  <span>{config.emoji}</span>
                  <span>{config.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reason */}
          <div className="space-y-2">
            <Label className="text-sm font-semibold text-foreground">Why do you want this game? (Optional)</Label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="It would be awesome because..."
              rows={3}
              className="w-full rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid var(--glass-border-color)",
                color: "var(--foreground)",
              }}
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={!name.trim() || submitting}
            className="w-full gap-2"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
          >
            {submitting ? (
              "Submitting..."
            ) : (
              <>
                <Send className="size-4" />
                Submit Request
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  )
}

export function GameRequestsSection() {
  const { user } = useAuth()
  const [requests, setRequests] = useState<GameRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<GameCategory | "all">("all")
  const [sortBy, setSortBy] = useState<"votes" | "recent">("votes")
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [votedRequests, setVotedRequests] = useState<Set<string>>(new Set())

  useEffect(() => {
    async function fetchRequests() {
      let query = supabase
        .from("game_requests")
        .select("*")
        .order(sortBy === "votes" ? "votes" : "created_at", { ascending: sortBy === "recent" })

      if (filter !== "all") {
        query = query.eq("category", filter)
      }

      const { data } = await query
      if (data) setRequests(data as GameRequest[])
      setLoading(false)
    }
    fetchRequests()
  }, [filter, sortBy])

  // For demo, we'll simulate voted state (in real app, you'd need a vote tracking table)
  useEffect(() => {
    if (user) {
      // In a real implementation, fetch user's votes from a game_request_votes table
      // For now, we'll use localStorage to persist votes
      const stored = localStorage.getItem(`gameverse_voted_games_${user.id}`)
      if (stored) {
        setVotedRequests(new Set(JSON.parse(stored)))
      }
    }
  }, [user])

  const handleVote = async (requestId: string) => {
    if (!user || votedRequests.has(requestId)) return

    // Update vote count
    const request = requests.find((r) => r.id === requestId)
    if (!request) return

    const { error } = await supabase
      .from("game_requests")
      .update({ votes: request.votes + 1 })
      .eq("id", requestId)

    if (!error) {
      // Update local state
      setRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, votes: r.votes + 1 } : r))
      )
      const newVoted = new Set(votedRequests)
      newVoted.add(requestId)
      setVotedRequests(newVoted)
      localStorage.setItem(`gameverse_voted_games_${user.id}`, JSON.stringify([...newVoted]))
    }
  }

  const handleSubmitRequest = async (name: string, category: GameCategory, reason: string) => {
    if (!user) return

    const { data, error } = await supabase
      .from("game_requests")
      .insert({
        user_id: user.id,
        game_name: name,
        category,
        reason: reason || null,
        votes: 1,
      })
      .select("*")
      .single()

    if (!error && data) {
      setRequests((prev) => [data as GameRequest, ...prev])
      // Add to voted set
      const newVoted = new Set(votedRequests)
      newVoted.add(data.id)
      setVotedRequests(newVoted)
    }
  }

  return (
    <section id="game-requests" className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10" data-reveal="up">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
            style={{
              background: "oklch(0.72 0.19 50 / 15%)",
              border: "1px solid oklch(0.72 0.19 50 / 30%)",
            }}
          >
            <Gamepad2 className="size-6 text-neon-orange" />
          </div>
          <h2
            className="section-title mb-3"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.19 50), oklch(0.78 0.18 65))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Game Requests
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            What games do you want to see on GameVerse? Vote for your favorites or submit new requests!
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6" data-reveal="fade">
          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter className="size-4 text-muted-foreground" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as GameCategory | "all")}
              className="rounded-lg px-3 py-2 text-sm bg-transparent border border-border focus:outline-none focus:ring-2 focus:ring-neon-purple/50"
              style={{
                background: "var(--glass-surface)",
                color: "var(--foreground)",
              }}
            >
              <option value="all">All Categories</option>
              {Object.entries(CATEGORY_CONFIG).map(([key, config]) => (
                <option key={key} value={key}>
                  {config.emoji} {config.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSortBy("votes")}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: sortBy === "votes" ? "oklch(0.52 0.28 295 / 15%)" : "var(--glass-surface)",
                border: `1px solid ${sortBy === "votes" ? "oklch(0.52 0.28 295 / 30%)" : "var(--glass-border-color)"}`,
                color: sortBy === "votes" ? "oklch(0.52 0.28 295)" : "var(--muted-foreground)",
              }}
            >
              <ChevronDown className="size-3.5" />
              Most Voted
            </button>
            <button
              onClick={() => setSortBy("recent")}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: sortBy === "recent" ? "oklch(0.52 0.28 295 / 15%)" : "var(--glass-surface)",
                border: `1px solid ${sortBy === "recent" ? "oklch(0.52 0.28 295 / 30%)" : "var(--glass-border-color)"}`,
                color: sortBy === "recent" ? "oklch(0.52 0.28 295)" : "var(--muted-foreground)",
              }}
            >
              Most Recent
            </button>
          </div>

          {/* Submit button */}
          <button
            onClick={() => user ? setShowSubmitModal(true) : null}
            disabled={!user}
            className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              color: "white",
            }}
          >
            <Plus className="size-4" />
            Request Game
          </button>
        </div>

        {/* Not logged in warning */}
        {!user && (
          <div
            className="mb-6 p-4 rounded-xl flex items-center gap-3"
            style={{
              background: "oklch(0.78 0.18 65 / 12%)",
              border: "1px solid oklch(0.78 0.18 65 / 25%)",
            }}
          >
            <Lock className="size-5 text-neon-gold shrink-0" />
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Sign in required</span> — You need an account to submit game requests and vote.
            </p>
          </div>
        )}

        {/* Requests list */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-20 rounded-xl animate-pulse"
                style={{ background: "var(--glass-surface)" }}
              />
            ))}
          </div>
        ) : requests.length === 0 ? (
          <div
            className="text-center p-8 rounded-xl"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <Sparkles className="size-8 mx-auto mb-3 text-neon-purple/50" />
            <p className="text-sm text-muted-foreground">
              No game requests yet. Be the first to suggest a game!
            </p>
          </div>
        ) : (
          <div className="space-y-3" data-reveal-stagger>
            {requests.map((request) => (
              <GameRequestCard
                key={request.id}
                request={request}
                hasVoted={votedRequests.has(request.id)}
                onVote={() => handleVote(request.id)}
                canVote={!!user}
              />
            ))}
          </div>
        )}
      </div>

      {/* Submit modal */}
      <SubmitGameRequestModal
        open={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        onSubmit={handleSubmitRequest}
      />
    </section>
  )
}
