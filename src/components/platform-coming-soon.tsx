import { useEffect, useState } from "react"
import {
  X, Rocket, Gamepad2, Zap, Trophy, Users, Bot, Wrench, Lock, Sparkles,
  MessageSquare, AlertCircle, Check, Clock, Star, Crown, Shield, Gift,
  ChevronRight, Calendar, HelpCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface TimelineEvent {
  id: string
  title: string
  description: string
  date: Date
  status: "upcoming" | "active" | "completed"
  icon: typeof Rocket
  color: string
}

const TIMELINE: TimelineEvent[] = [
  {
    id: "beta-opens",
    title: "Public Beta Website Opens",
    description: "The GameVerse public beta website goes live for early testing",
    date: new Date("2026-08-15T00:01:00+05:30"),
    status: "upcoming",
    icon: Rocket,
    color: "oklch(0.72 0.18 155)",
  },
  {
    id: "feedback-opens",
    title: "Feedback & Suggestions Portal Opens",
    description: "Share your ideas, report bugs, and help shape GameVerse",
    date: new Date("2026-08-28T00:01:00+05:30"),
    status: "upcoming",
    icon: MessageSquare,
    color: "oklch(0.52 0.28 295)",
  },
  {
    id: "feedback-closes",
    title: "Feedback & Suggestions Portal Closes",
    description: "Final day to submit feedback before review period begins",
    date: new Date("2026-11-30T23:59:00+05:30"),
    status: "upcoming",
    icon: AlertCircle,
    color: "oklch(0.78 0.18 65)",
  },
  {
    id: "beta-closes",
    title: "Public Beta Website Closes",
    description: "Beta ends as we prepare for the official launch",
    date: new Date("2026-12-12T23:59:00+05:30"),
    status: "upcoming",
    icon: X,
    color: "oklch(0.65 0.25 320)",
  },
  {
    id: "launch",
    title: "Official GameVerse Launch",
    description: "GameVerse officially launches to the world",
    date: new Date("2027-01-01T00:01:00+05:30"),
    status: "upcoming",
    icon: Sparkles,
    color: "oklch(0.52 0.28 295)",
  },
]

const FEATURES = [
  { icon: Gamepad2, label: "100+ Games", desc: "Arcade, Puzzle, Strategy & more", color: "oklch(0.52 0.28 295)" },
  { icon: Trophy, label: "Leaderboards", desc: "Compete globally", color: "oklch(0.78 0.18 65)" },
  { icon: Bot, label: "AI Assistant", desc: "Smart game recommendations", color: "oklch(0.69 0.15 210)" },
  { icon: Users, label: "Communities", desc: "Find your squad", color: "oklch(0.65 0.25 320)" },
  { icon: Zap, label: "XP & Levels", desc: "Earn & rank up", color: "oklch(0.72 0.18 155)" },
  { icon: Sparkles, label: "Much More", desc: "100+ features planned", color: "oklch(0.78 0.18 65)" },
]

const FAQ_ITEMS = [
  {
    q: "What is the purpose of this beta website?",
    a: "This public beta website is built specifically for testing GameVerse before the official launch. It allows us to verify platform stability, backend infrastructure, authentication systems, browser games, AI systems, user experience, performance, and security.",
  },
  {
    q: "Will my progress carry over to the official platform?",
    a: "No, this is a testing environment. All data including accounts, progress, and achievements will be reset when the official platform launches in January 2027.",
  },
  {
    q: "Can I suggest new features during beta?",
    a: "Yes! The Feedback Portal opens on August 28, 2026. You can submit suggestions, report bugs, and help shape the official GameVerse platform. Note that changes won't be made to this beta site, but all feedback will be considered for the launch.",
  },
  {
    q: "What features are available during beta?",
    a: "Almost all planned core features: authentication system, browser game library, AI recommendations, community features preview, leaderboards, XP tracking, and feedback submission.",
  },
  {
    q: "What is a Founder Badge?",
    a: "Founders are users who sign up during the beta period and will receive an exclusive 'Founder' badge on their profile when the official platform launches. This badge will never be available again after the beta ends.",
  },
  {
    q: "When does the official platform launch?",
    a: "GameVerse officially launches on January 1, 2027. The beta website closes on December 12, 2026, giving us time to finalize everything based on your feedback.",
  },
]

function formatCountdown(date: Date): { value: number; label: string }[] {
  const now = new Date()
  const diff = Math.max(0, date.getTime() - now.getTime())

  const d = Math.floor(diff / (1000 * 60 * 60 * 24))
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const m = Math.floor((diff / (1000 * 60)) % 60)
  const s = Math.floor((diff / 1000) % 60)

  return [
    { value: d, label: "Days" },
    { value: h, label: "Hours" },
    { value: m, label: "Minutes" },
    { value: s, label: "Seconds" },
  ]
}

function getNextEvent(): TimelineEvent | null {
  const now = new Date()
  return TIMELINE.find((e) => e.date > now) || TIMELINE[TIMELINE.length - 1]
}

function TimelineItem({ event, isNext }: { event: TimelineEvent; isNext: boolean }) {
  const Icon = event.icon
  const [countdown, setCountdown] = useState(formatCountdown(event.date))

  useEffect(() => {
    if (!isNext) return
    const id = setInterval(() => setCountdown(formatCountdown(event.date)), 1000)
    return () => clearInterval(id)
  }, [event.date, isNext])

  const now = new Date()
  const isPast = event.date < now
  const isCurrent = isNext

  const colorFade20 = event.color.replace(")", " / 20%)")
  const colorFade40 = event.color.replace(")", " / 40%)")
  const colorFade50 = event.color.replace(")", " / 50%)")
  const colorFade8 = event.color.replace(")", " / 8%)")
  const colorFade30 = event.color.replace(")", " / 30%)")

  return (
    <div className="flex gap-4">
      {/* Timeline connector */}
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{
            background: isPast ? event.color : colorFade20,
            border: `2px solid ${isPast ? event.color : colorFade40}`,
            boxShadow: isPast ? `0 0 16px ${colorFade50}` : "none",
          }}
        >
          <Icon className="size-5" style={{ color: isPast ? "white" : event.color }} />
        </div>
        <div
          className="w-0.5 flex-1 my-2"
          style={{ background: isPast ? colorFade40 : "oklch(1 0 0 / 10%)" }}
        />
      </div>

      {/* Card */}
      <div
        className="flex-1 pb-6 rounded-xl"
        style={{
          background: isCurrent ? colorFade8 : "oklch(1 0 0 / 3%)",
          border: `1px solid ${isCurrent ? colorFade30 : "oklch(1 0 0 / 8%)"}`,
        }}
      >
        <div className="p-4">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: event.color }}>
                {event.date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
              <h4 className="text-sm font-bold text-white">{event.title}</h4>
            </div>
            {isPast && (
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full text-[9px] font-bold shrink-0"
                style={{ background: event.color.replace(")", " / 15%)"), color: event.color }}
              >
                <Check className="size-3" />
                Done
              </div>
            )}
            {isCurrent && !isPast && (
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full text-[9px] font-bold animate-pulse shrink-0"
                style={{ background: event.color.replace(")", " / 20%)"), color: event.color }}
              >
                <Clock className="size-3" />
                Next
              </div>
            )}
          </div>
          <p className="text-xs text-white/50 mb-3">{event.description}</p>

          {/* Countdown for next event */}
          {isCurrent && !isPast && (
            <div className="grid grid-cols-4 gap-1.5">
              {countdown.map(({ value, label }) => {
                const fade10 = event.color.replace(")", " / 10%)")
                const fade20 = event.color.replace(")", " / 20%)")
                return (
                  <div
                    key={label}
                    className="text-center p-2 rounded-lg"
                    style={{
                      background: fade10,
                      border: `1px solid ${fade20}`,
                    }}
                  >
                    <div
                      className="text-lg font-black tabular-nums"
                      style={{ color: event.color, fontFamily: "Orbitron, sans-serif" }}
                    >
                      {String(value).padStart(2, "0")}
                    </div>
                    <div className="text-[8px] text-white/40 uppercase tracking-wider">{label}</div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function PlatformComingSoonModal({ onClose }: { onClose: () => void }) {
  const [nextEvent, setNextEvent] = useState(getNextEvent())
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    const id = setInterval(() => setNextEvent(getNextEvent()), 60000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onEsc)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onEsc)
      document.body.style.overflow = ""
    }
  }, [onClose])

  const scrollToSection = (id: string) => {
    onClose()
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100)
  }

  return (
    <div
      className="fixed inset-0 z-[300] flex items-start justify-center overflow-y-auto py-8 px-4"
      style={{ background: "oklch(0 0 0 / 95%)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden my-auto"
        style={{
          background: "oklch(0.06 0.02 265)",
          border: "1px solid oklch(0.52 0.28 295 / 40%)",
          boxShadow: "0 0 100px oklch(0.52 0.28 295 / 20%), 0 0 200px oklch(0.52 0.28 295 / 10%), 0 40px 80px oklch(0 0 0 / 60%)",
        }}
      >
        {/* Gradient top bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0.52 0.28 295), oklch(0.65 0.25 320), oklch(0.69 0.15 210), oklch(0.52 0.28 295), transparent)" }}
        />

        {/* Background glow orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-[0.08] blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295), transparent)" }}
          />
          <div
            className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full opacity-[0.06] blur-3xl"
            style={{ background: "radial-gradient(circle, oklch(0.65 0.25 320), transparent)" }}
          />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="fixed top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:bg-white/10"
          style={{ background: "oklch(1 0 0 / 8%)", border: "1px solid oklch(1 0 0 / 15%)", color: "oklch(1 0 0 / 60%)" }}
        >
          <X className="size-5" />
        </button>

        {/* Content */}
        <div className="relative p-6 sm:p-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="relative inline-block mb-5">
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto"
                style={{
                  background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                  boxShadow: "0 0 60px oklch(0.52 0.28 295 / 50%), 0 0 120px oklch(0.52 0.28 295 / 20%)",
                }}
              >
                <Gamepad2 className="size-12 text-white" />
              </div>
              <div
                className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "oklch(0.65 0.25 320)", boxShadow: "0 0 16px oklch(0.65 0.25 320 / 60%)" }}
              >
                <Wrench className="size-4 text-white" />
              </div>
            </div>

            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-4"
              style={{
                background: "oklch(0.65 0.25 320 / 15%)",
                border: "1px solid oklch(0.65 0.25 320 / 40%)",
                color: "oklch(0.80 0.20 320)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "oklch(0.80 0.20 320)" }} />
              Public Beta Testing Phase
            </div>

            <h1
              className="text-3xl sm:text-4xl font-black text-white mb-4"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Help Shape GameVerse
            </h1>
            <p className="text-white/50 text-sm leading-relaxed max-w-2xl mx-auto">
              This is a <span className="text-white/80 font-semibold">public beta website</span> built only for testing
              GameVerse before the official launch. The visual design and appearance are completely different from the
              final platform. Join us in making GameVerse the best it can be!
            </p>
          </div>

          {/* What to Expect */}
          <div
            className="rounded-2xl p-6 mb-8"
            style={{ background: "oklch(0.52 0.28 295 / 8%)", border: "1px solid oklch(0.52 0.28 295 / 25%)" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}
              >
                <Zap className="size-5 text-white" />
              </div>
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
                What to Expect During Beta
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-2">
              {[
                { icon: Shield, text: "Full authentication system testing", color: "oklch(0.72 0.18 155)" },
                { icon: Gamepad2, text: "Browser game library access", color: "oklch(0.52 0.28 295)" },
                { icon: Bot, text: "AI recommendation testing", color: "oklch(0.69 0.15 210)" },
                { icon: Users, text: "Community features preview", color: "oklch(0.65 0.25 320)" },
                { icon: Trophy, text: "Leaderboards and XP tracking", color: "oklch(0.78 0.18 65)" },
                { icon: MessageSquare, text: "Report bugs and issues", color: "oklch(0.65 0.25 320)" },
              ].map(({ icon: Icon, text, color }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 p-3 rounded-lg"
                  style={{ background: `${color.replace(")", " / 8%)")}`, border: `1px solid ${color.replace(")", " / 15%)")}` }}
                >
                  <Icon className="size-4 shrink-0" style={{ color }} />
                  <span className="text-xs text-white/80">{text}</span>
                </div>
              ))}
            </div>

            <div
              className="mt-4 rounded-xl p-4 flex items-start gap-3"
              style={{ background: "oklch(0.78 0.18 65 / 10%)", border: "1px solid oklch(0.78 0.18 65 / 20%)" }}
            >
              <Lock className="size-4 shrink-0 mt-0.5" style={{ color: "oklch(0.78 0.18 65)" }} />
              <p className="text-xs text-white/50 leading-relaxed">
                Although you're encouraged to submit suggestions, <span className="text-white/75 font-semibold">no major
                design changes</span> will be made to this beta website. All feedback will be reviewed and considered for
                the <span className="text-white/75 font-semibold">official GameVerse platform launching January 2027</span>.
              </p>
            </div>
          </div>

          {/* Beta Timeline */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="size-5" style={{ color: "oklch(0.52 0.28 295)" }} />
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
                Beta Timeline
              </h2>
            </div>
            <div className="max-w-xl mx-auto">
              {TIMELINE.map((event) => (
                <TimelineItem key={event.id} event={event} isNext={nextEvent?.id === event.id} />
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="size-5" style={{ color: "oklch(0.72 0.18 155)" }} />
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
                Platform Features
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {FEATURES.map(({ icon: Icon, label, desc, color }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl text-center"
                  style={{ background: `${color.replace(")", " / 8%)")}`, border: `1px solid ${color.replace(")", " / 18%)")}` }}
                >
                  <Icon className="size-5 shrink-0" style={{ color }} />
                  <p className="text-xs font-bold text-white/90">{label}</p>
                  <p className="text-[10px] text-white/40">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Founder & Beta Tester Info */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div
              className="rounded-2xl p-5"
              style={{
                background: "linear-gradient(135deg, oklch(0.78 0.18 65 / 12%), oklch(0.72 0.18 155 / 8%))",
                border: "1px solid oklch(0.78 0.18 65 / 25%)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, oklch(0.78 0.18 65), oklch(0.72 0.18 155))" }}
                >
                  <Crown className="size-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Founder Badge</h3>
                  <p className="text-[10px] text-white/40">Exclusive & Limited</p>
                </div>
              </div>
              <p className="text-xs text-white/50 leading-relaxed mb-3">
                Sign up during the beta period to earn an exclusive <span className="text-white/80 font-semibold">"Founder"
                badge</span> on your profile. This badge will <span className="text-white/80 font-semibold">never be
                available again</span> after the beta ends.
              </p>
              <div className="flex items-center gap-2">
                <div
                  className="px-3 py-1.5 rounded-full text-[10px] font-bold"
                  style={{ background: "oklch(0.78 0.18 65 / 20%)", color: "oklch(0.88 0.15 65)", border: "1px solid oklch(0.78 0.18 65 / 30%)" }}
                >
                  <Star className="size-3 inline mr-1" />
                  Limited Edition
                </div>
                <div
                  className="px-3 py-1.5 rounded-full text-[10px] font-bold"
                  style={{ background: "oklch(0.72 0.18 155 / 15%)", color: "oklch(0.82 0.15 155)", border: "1px solid oklch(0.72 0.18 155 / 25%)" }}
                >
                  <Shield className="size-3 inline mr-1" />
                  Permanent
                </div>
              </div>
            </div>

            <div
              className="rounded-2xl p-5"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 12%), oklch(0.69 0.15 210 / 8%))",
                border: "1px solid oklch(0.52 0.28 295 / 25%)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.69 0.15 210))" }}
                >
                  <Gift className="size-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Beta Tester Rewards</h3>
                  <p className="text-[10px] text-white/40">Special Recognition</p>
                </div>
              </div>
              <p className="text-xs text-white/50 leading-relaxed mb-3">
                Active beta testers who provide valuable feedback may receive a <span className="text-white/80 font-semibold">
                "Beta Tester" badge</span>, recognition on the Founder Wall, and potential early access to new features
                on the official platform.
              </p>
              <div className="flex items-center gap-2">
                <div
                  className="px-3 py-1.5 rounded-full text-[10px] font-bold"
                  style={{ background: "oklch(0.52 0.28 295 / 15%)", color: "oklch(0.72 0.22 295)", border: "1px solid oklch(0.52 0.28 295 / 25%)" }}
                >
                  <Trophy className="size-3 inline mr-1" />
                  Founder Wall
                </div>
                <div
                  className="px-3 py-1.5 rounded-full text-[10px] font-bold"
                  style={{ background: "oklch(0.65 0.25 320 / 15%)", color: "oklch(0.80 0.20 320)", border: "1px solid oklch(0.65 0.25 320 / 25%)" }}
                >
                  <Zap className="size-3 inline mr-1" />
                  Early Access
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Schedule */}
          <div
            className="rounded-2xl p-6 mb-8"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.18 155 / 8%), oklch(0.52 0.28 295 / 6%))",
              border: "1px solid oklch(0.72 0.18 155 / 20%)",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "oklch(0.52 0.28 295)" }}
              >
                <MessageSquare className="size-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
                  Feedback Schedule
                </h2>
                <p className="text-xs text-white/40">Your voice matters</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div
                className="p-4 rounded-xl text-center"
                style={{ background: "oklch(0.65 0.25 320 / 10%)", border: "1px solid oklch(0.65 0.25 320 / 20%)" }}
              >
                <Calendar className="size-5 mx-auto mb-2" style={{ color: "oklch(0.80 0.20 320)" }} />
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-1">Feedback Opens</p>
                <p className="text-sm font-bold" style={{ color: "oklch(0.80 0.20 320)", fontFamily: "Orbitron, sans-serif" }}>Aug 28, 2026</p>
              </div>
              <div
                className="p-4 rounded-xl text-center"
                style={{ background: "oklch(0.78 0.18 65 / 10%)", border: "1px solid oklch(0.78 0.18 65 / 20%)" }}
              >
                <AlertCircle className="size-5 mx-auto mb-2" style={{ color: "oklch(0.88 0.15 65)" }} />
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-1">Feedback Closes</p>
                <p className="text-sm font-bold" style={{ color: "oklch(0.88 0.15 65)", fontFamily: "Orbitron, sans-serif" }}>Nov 30, 2026</p>
              </div>
              <div
                className="p-4 rounded-xl text-center"
                style={{ background: "oklch(0.52 0.28 295 / 10%)", border: "1px solid oklch(0.52 0.28 295 / 20%)" }}
              >
                <Rocket className="size-5 mx-auto mb-2" style={{ color: "oklch(0.72 0.22 295)" }} />
                <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-1">Official Launch</p>
                <p className="text-sm font-bold" style={{ color: "oklch(0.72 0.22 295)", fontFamily: "Orbitron, sans-serif" }}>Jan 1, 2027</p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-5">
              <HelpCircle className="size-5" style={{ color: "oklch(0.69 0.15 210)" }} />
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
                Frequently Asked Questions
              </h2>
            </div>
            <div className="space-y-2">
              {FAQ_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl overflow-hidden transition-all"
                  style={{
                    background: openFaq === idx ? "oklch(0.52 0.28 295 / 10%)" : "oklch(1 0 0 / 3%)",
                    border: `1px solid ${openFaq === idx ? "oklch(0.52 0.28 295 / 25%)" : "oklch(1 0 0 / 8%)"}`,
                  }}
                >
                  <button
                    className="w-full flex items-center justify-between p-4 text-left"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  >
                    <span className="text-xs font-semibold text-white/80 pr-4">{item.q}</span>
                    <ChevronRight
                      className="size-4 shrink-0 transition-transform"
                      style={{
                        color: "oklch(0.52 0.28 295)",
                        transform: openFaq === idx ? "rotate(90deg)" : "rotate(0deg)",
                      }}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-4 pb-4">
                      <p className="text-xs text-white/50 leading-relaxed">{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              className="flex-1 gap-2 h-12 font-bold text-white text-sm"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                boxShadow: "0 0 24px oklch(0.52 0.28 295 / 35%)",
              }}
              onClick={() => scrollToSection("newsletter")}
            >
              <Rocket className="size-4" />
              Get Launch Notification
            </Button>
            <Button
              className="flex-1 gap-2 h-12 font-bold text-sm"
              style={{
                background: "oklch(0.72 0.18 155 / 15%)",
                color: "oklch(0.82 0.15 155)",
                border: "1px solid oklch(0.72 0.18 155 / 25%)",
              }}
              onClick={() => scrollToSection("feedback")}
            >
              <MessageSquare className="size-4" />
              Submit Feedback
            </Button>
            <Button
              variant="ghost"
              className="h-12 px-6 font-medium text-sm"
              style={{ color: "oklch(1 0 0 / 40%)", border: "1px solid oklch(1 0 0 / 10%)" }}
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
