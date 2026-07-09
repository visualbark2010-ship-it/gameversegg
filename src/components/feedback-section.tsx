import { useState, useEffect } from "react"
import {
  MessageSquare,
  Bug,
  Lightbulb,
  Palette,
  Gauge,
  Gamepad2,
  Bot,
  HelpCircle,
  Upload,
  X,
  Check,
  Loader2,
  Send,
  Clock,
  CheckCircle2,
  Eye,
  Lock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import { supabase } from "@/lib/supabase"

type Category = "bug_report" | "feature_request" | "ui_ux_improvement" | "performance" | "game_request" | "ai_feature" | "other"
type Status = "pending" | "in_review" | "acknowledged" | "resolved" | "closed"

interface FeedbackSubmission {
  id: string
  title: string
  category: Category
  status: Status
  created_at: string
}

const CATEGORIES: { value: Category; label: string; icon: typeof Bug; desc: string; color: string }[] = [
  { value: "bug_report", label: "Bug Report", icon: Bug, desc: "Something isn't working", color: "oklch(0.62 0.22 25)" },
  { value: "feature_request", label: "Feature Request", icon: Lightbulb, desc: "New feature idea", color: "oklch(0.72 0.18 155)" },
  { value: "ui_ux_improvement", label: "UI/UX Improvement", icon: Palette, desc: "Visual or UX enhancement", color: "oklch(0.69 0.15 210)" },
  { value: "performance", label: "Performance", icon: Gauge, desc: "Speed or lag issues", color: "oklch(0.78 0.18 65)" },
  { value: "game_request", label: "Game Request", icon: Gamepad2, desc: "Suggest a game to add", color: "oklch(0.52 0.28 295)" },
  { value: "ai_feature", label: "AI Feature", icon: Bot, desc: "AI-related feedback", color: "oklch(0.58 0.22 258)" },
  { value: "other", label: "Other", icon: HelpCircle, desc: "Anything else", color: "oklch(0.65 0.25 320)" },
]

const STATUS_CONFIG: Record<Status, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: "Pending", color: "oklch(0.65 0.25 320)", icon: Clock },
  in_review: { label: "In Review", color: "oklch(0.69 0.15 210)", icon: Eye },
  acknowledged: { label: "Acknowledged", color: "oklch(0.72 0.18 155)", icon: Check },
  resolved: { label: "Resolved", color: "oklch(0.72 0.18 155)", icon: CheckCircle2 },
  closed: { label: "Closed", color: "oklch(0.55 0.08 265)", icon: Lock },
}

const PORTAL_OPEN_DATE = new Date("2026-08-28T00:01:00+05:30")
const PORTAL_CLOSE_DATE = new Date("2026-11-30T23:59:00+05:30")

function formatCountdown(date: Date) {
  const now = new Date()
  const diff = Math.max(0, date.getTime() - now.getTime())
  const d = Math.floor(diff / (1000 * 60 * 60 * 24))
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const m = Math.floor((diff / (1000 * 60)) % 60)
  return { d, h, m }
}

function FeedbackPortalNotOpen({ onClose }: { onClose: () => void }) {
  const [countdown, setCountdown] = useState(formatCountdown(PORTAL_OPEN_DATE))

  useEffect(() => {
    const id = setInterval(() => setCountdown(formatCountdown(PORTAL_OPEN_DATE)), 60000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 90%)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl overflow-hidden"
        style={{
          background: "oklch(0.07 0.025 265)",
          border: "1px solid oklch(0.52 0.28 295 / 40%)",
          boxShadow: "0 0 100px oklch(0.52 0.28 295 / 25%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gradient top bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0.52 0.28 295), oklch(0.65 0.25 320), transparent)" }}
        />

        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none opacity-50">
          <div
            className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295 / 20%), transparent)" }}
          />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X className="size-4 text-white/50" />
        </button>

        <div className="relative p-8 text-center">
          {/* Icon */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              boxShadow: "0 0 40px oklch(0.52 0.28 295 / 50%)",
            }}
          >
            <Lock className="size-8 text-white" />
          </div>

          {/* Badge */}
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold mb-4"
            style={{
              background: "oklch(0.78 0.18 65 / 15%)",
              border: "1px solid oklch(0.78 0.18 65 / 40%)",
              color: "oklch(0.80 0.18 65)",
            }}
          >
            <Clock className="size-3" />
            Opening Soon
          </div>

          <h2
            className="text-xl font-black text-white mb-3"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Feedback Portal Opening Soon
          </h2>

          <p className="text-white/55 text-sm leading-relaxed max-w-sm mx-auto mb-6">
            The Feedback & Suggestions Portal will open on
            <strong className="text-white/80"> August 28, 2026 at 12:01 AM IST</strong>.
            You'll be able to report bugs, submit feature requests, suggest UI/UX improvements, and help shape the future of GameVerse.
          </p>

          {/* Countdown */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div
              className="text-center p-3 rounded-xl"
              style={{ background: "oklch(0.52 0.28 295 / 10%)", border: "1px solid oklch(0.52 0.28 295 / 20%)" }}
            >
              <div
                className="text-2xl font-black"
                style={{ color: "oklch(0.52 0.28 295)", fontFamily: "Orbitron, sans-serif" }}
              >
                {countdown.d}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Days</div>
            </div>
            <span className="text-xl font-bold text-white/30">:</span>
            <div
              className="text-center p-3 rounded-xl"
              style={{ background: "oklch(0.58 0.22 258 / 10%)", border: "1px solid oklch(0.58 0.22 258 / 20%)" }}
            >
              <div
                className="text-2xl font-black"
                style={{ color: "oklch(0.58 0.22 258)", fontFamily: "Orbitron, sans-serif" }}
              >
                {String(countdown.h).padStart(2, "0")}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Hours</div>
            </div>
            <span className="text-xl font-bold text-white/30">:</span>
            <div
              className="text-center p-3 rounded-xl"
              style={{ background: "oklch(0.69 0.15 210 / 10%)", border: "1px solid oklch(0.69 0.15 210 / 20%)" }}
            >
              <div
                className="text-2xl font-black"
                style={{ color: "oklch(0.69 0.15 210)", fontFamily: "Orbitron, sans-serif" }}
              >
                {String(countdown.m).padStart(2, "0")}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Minutes</div>
            </div>
          </div>

          {/* Info box */}
          <div
            className="rounded-xl p-4 text-left"
            style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid oklch(1 0 0 / 10%)" }}
          >
            <p className="text-white/50 text-xs leading-relaxed">
              Submissions will remain open until <strong className="text-white/70">November 30, 2026</strong>,
              after which the portal becomes read-only while we review all feedback before launch.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FeedbackSubmissionModal({ onClose }: { onClose: () => void }) {
  const { user } = useAuth()
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState<Category>("other")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !title.trim() || !description.trim()) return

    setLoading(true)
    const { error } = await supabase.from("feedback_submissions").insert({
      user_id: user.id,
      title: title.trim(),
      description: description.trim(),
      category,
    })

    setLoading(false)
    if (!error) {
      setSuccess(true)
    }
  }

  if (success) {
    return (
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{ background: "oklch(0 0 0 / 90%)" }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div
          className="relative w-full max-w-md rounded-2xl p-8 text-center"
          style={{
            background: "oklch(0.07 0.025 265)",
            border: "1px solid oklch(0.72 0.18 155 / 40%)",
          }}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.18 155), oklch(0.55 0.15 140))",
              boxShadow: "0 0 30px oklch(0.72 0.18 155 / 50%)",
            }}
          >
            <Check className="size-7 text-white" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>
            Feedback Submitted!
          </h3>
          <p className="text-white/50 text-sm mb-6">
            Thank you for helping improve GameVerse. We'll review your submission.
          </p>
          <Button
            onClick={onClose}
            className="gap-2"
            style={{ background: "oklch(0.72 0.18 155)" }}
          >
            Close
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 90%)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl overflow-hidden"
        style={{
          background: "oklch(0.07 0.025 265)",
          border: "1px solid oklch(0.52 0.28 295 / 40%)",
          boxShadow: "0 0 60px oklch(0.52 0.28 295 / 20%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{ borderColor: "oklch(1 0 0 / 10%)", background: "oklch(0.52 0.28 295 / 8%)" }}
        >
          <div className="flex items-center gap-2.5">
            <MessageSquare className="size-5 text-neon-purple" />
            <h3 className="text-base font-bold text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
              Submit Feedback
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="size-4 text-white/50" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Category */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon
                const isSelected = category === cat.value
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setCategory(cat.value)}
                    className="flex flex-col items-center gap-1 p-2.5 rounded-xl transition-all"
                    style={{
                      background: isSelected ? `${cat.color.replace(")", " / 15%)")}` : "oklch(1 0 0 / 4%)",
                      border: `1px solid ${isSelected ? cat.color.replace(")", " / 40%)") : "oklch(1 0 0 / 10%)"}`,
                    }}
                  >
                    <Icon className="size-4" style={{ color: isSelected ? cat.color : "oklch(1 0 0 / 40%)" }} />
                    <span
                      className="text-[10px] font-semibold"
                      style={{ color: isSelected ? cat.color : "oklch(1 0 0 / 50%)" }}
                    >
                      {cat.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief summary of your feedback"
              className="w-full px-4 py-3 rounded-xl text-sm bg-transparent"
              style={{
                background: "oklch(1 0 0 / 5%)",
                border: "1px solid oklch(1 0 0 / 10%)",
              }}
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white/60 uppercase tracking-wider">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                category === "bug_report"
                  ? "Describe the bug: what happened, what you expected, and steps to reproduce..."
                  : category === "feature_request"
                    ? "Describe your feature idea and how it would benefit GameVerse..."
                    : "Provide detailed feedback..."
              }
              className="w-full h-32 px-4 py-3 rounded-xl text-sm resize-none bg-transparent"
              style={{
                background: "oklch(1 0 0 / 5%)",
                border: "1px solid oklch(1 0 0 / 10%)",
              }}
              required
            />
          </div>

          {/* Screenshot upload placeholder */}
          <div
            className="border border-dashed rounded-xl p-4 text-center cursor-pointer hover:border-white/30 transition-colors"
            style={{ borderColor: "oklch(1 0 0 / 15%)" }}
          >
            <Upload className="size-5 mx-auto mb-2 text-white/30" />
            <p className="text-xs text-white/40">Drag screenshots here or click to upload</p>
            <p className="text-[10px] text-white/20 mt-1">PNG, JPG up to 5MB (optional)</p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !title.trim() || !description.trim()}
            className="w-full h-12 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              boxShadow: "0 0 24px oklch(0.52 0.28 295 / 30%)",
            }}
          >
            {loading ? <Loader2 className="size-5 animate-spin mx-auto" /> : "Submit Feedback"}
          </button>
        </form>
      </div>
    </div>
  )
}

export function FeedbackSection() {
  const { user } = useAuth()
  const [showModal, setShowModal] = useState(false)
  const [portalStatus, setPortalStatus] = useState<"before" | "open" | "closed">("before")
  const [submissions, setSubmissions] = useState<FeedbackSubmission[]>([])

  useEffect(() => {
    const now = new Date()
    if (now < PORTAL_OPEN_DATE) {
      setPortalStatus("before")
    } else if (now >= PORTAL_OPEN_DATE && now < PORTAL_CLOSE_DATE) {
      setPortalStatus("open")
    } else {
      setPortalStatus("closed")
    }
  }, [])

  useEffect(() => {
    if (!user || portalStatus !== "open") return

    async function fetchSubmissions() {
      const userId = user!.id
      const { data } = await supabase
        .from("feedback_submissions")
        .select("id, title, category, status, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(10)
      if (data) setSubmissions(data as FeedbackSubmission[])
    }
    fetchSubmissions()
  }, [user, portalStatus])

  const handleClick = () => {
    if (portalStatus === "before") {
      setShowModal(true)
    } else if (portalStatus === "open" && user) {
      setShowModal(true)
    } else if (portalStatus === "open" && !user) {
      // Open auth
      setShowModal(true)
    }
  }

  return (
    <>
      <section id="feedback" className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
              style={{
                background: "oklch(0.52 0.28 295 / 15%)",
                border: "1px solid oklch(0.52 0.28 295 / 30%)",
                color: "oklch(0.72 0.22 295)",
              }}
            >
              <MessageSquare className="size-4" />
              Shape the Future
            </div>
            <h2
              className="text-3xl sm:text-4xl font-black text-foreground mb-3"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Feedback & Suggestions
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Your feedback directly influences our development. Help us build the gaming platform you've always wanted.
            </p>
          </div>

          {/* Status Cards */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {CATEGORIES.slice(0, 6).map((cat) => {
              const Icon = cat.icon
              return (
                <div
                  key={cat.value}
                  className="rounded-xl p-4 card-zoom cursor-pointer"
                  style={{
                    background: `${cat.color.replace(")", " / 8%)")}`,
                    border: `1px solid ${cat.color.replace(")", " / 18%)")}`,
                  }}
                  onClick={handleClick}
                >
                  <Icon className="size-5 mb-2" style={{ color: cat.color }} />
                  <p className="text-sm font-semibold text-foreground">{cat.label}</p>
                  <p className="text-xs text-muted-foreground">{cat.desc}</p>
                </div>
              )
            })}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              size="lg"
              className="gap-2 font-bold"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                boxShadow: "0 0 30px oklch(0.52 0.28 295 / 30%)",
              }}
              onClick={handleClick}
            >
              <Send className="size-5" />
              Submit Feedback
            </Button>
          </div>

          {/* User's submissions */}
          {user && submissions.length > 0 && (
            <div className="mt-8">
              <h4 className="text-sm font bold text-foreground mb-3">Your Submissions</h4>
              <div className="space-y-2">
                {submissions.map((s) => {
                  const statusConfig = STATUS_CONFIG[s.status]
                  const catConfig = CATEGORIES.find((c) => c.value === s.category)
                  const StatusIcon = statusConfig.icon
                  return (
                    <div
                      key={s.id}
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{s.title}</p>
                        <p className="text-xs text-muted-foreground">{catConfig?.label}</p>
                      </div>
                      <div
                        className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-semibold"
                        style={{
                          background: `${statusConfig.color.replace(")", " / 15%)")}`,
                          color: statusConfig.color,
                        }}
                      >
                        <StatusIcon className="size-3" />
                        {statusConfig.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {showModal && portalStatus === "before" && (
        <FeedbackPortalNotOpen onClose={() => setShowModal(false)} />
      )}
      {showModal && portalStatus === "open" && user && (
        <FeedbackSubmissionModal onClose={() => setShowModal(false)} />
      )}
      {showModal && portalStatus === "open" && !user && (
        <FeedbackPortalNotOpen onClose={() => setShowModal(false)} />
      )}
    </>
  )
}
