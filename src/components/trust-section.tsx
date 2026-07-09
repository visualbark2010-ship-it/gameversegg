import { Shield, Lock, Server, Users, Star, Quote, CheckCircle2, Zap, Globe, HeartHandshake } from "lucide-react"

const STATS = [
  { value: "100+", label: "Browser Games", icon: Zap, color: "oklch(0.52 0.28 295)" },
  { value: "50K+", label: "Waitlist Spots", icon: Users, color: "oklch(0.58 0.22 258)" },
  { value: "15+", label: "Countries", icon: Globe, color: "oklch(0.69 0.15 210)" },
  { value: "99.9%", label: "Uptime Target", icon: Server, color: "oklch(0.72 0.18 155)" },
]

const TESTIMONIALS = [
  {
    quote: "GameVerse is exactly what browser gaming has needed for years. A real platform, not just a collection of sites.",
    author: "Alex Chen",
    role: "Game Developer",
    avatar: "AC",
    color: "oklch(0.52 0.28 295)",
  },
  {
    quote: "The AI recommendations are actually useful. It found 5 games I love that I never would have discovered otherwise.",
    author: "Maya Rodriguez",
    role: "Beta Tester",
    avatar: "MR",
    color: "oklch(0.58 0.22 258)",
  },
  {
    quote: "Finally, a gaming platform that puts community first. The clubs feature is a game-changer.",
    author: "Jordan Kim",
    role: "Community Leader",
    avatar: "JK",
    color: "oklch(0.65 0.25 320)",
  },
]

const SECURITY_POINTS = [
  { label: "End-to-end encryption", icon: Lock },
  { label: "GDPR & CCPA compliant", icon: Shield },
  { label: "No data sold to third parties", icon: HeartHandshake },
  { label: "Regular security audits", icon: CheckCircle2 },
]

export function TrustSection() {
  return (
    <section id="trust" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-cyan">
            Trusted & Secure
          </p>
          <h2 className="section-title gradient-text-purple mb-3">Built for Gamers, By Gamers</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            We're committed to building a platform that's safe, transparent, and worthy of your trust.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="rounded-2xl p-6 text-center group transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: "var(--glass-surface)",
                  border: "1px solid var(--glass-border-color)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = stat.color.replace(")", " / 40%)")
                  el.style.boxShadow = `0 0 30px ${stat.color.replace(")", " / 12%)")}`
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = "var(--glass-border-color)"
                  el.style.boxShadow = "none"
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{
                    background: stat.color.replace(")", " / 15%)"),
                    border: `1px solid ${stat.color.replace(")", " / 30%)")}`,
                  }}
                >
                  <Icon className="size-5" style={{ color: stat.color }} />
                </div>
                <p
                  className="text-2xl font-black text-foreground mb-1"
                  style={{ fontFamily: "Orbitron, sans-serif", color: stat.color }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            )
          })}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.author}
              className="rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid var(--glass-border-color)",
              }}
            >
              <Quote
                className="absolute top-4 right-4 size-8 opacity-10"
                style={{ color: t.color }}
              />
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                "{t.quote}"
              </p>
              <div className="flex gap-0.5 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3 fill-current" style={{ color: t.color }} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Security Badge */}
        <div
          className="rounded-2xl p-8 text-center"
          style={{
            background: "linear-gradient(135deg, oklch(0.72 0.18 155 / 8%), oklch(0.69 0.15 210 / 5%))",
            border: "1px solid oklch(0.72 0.18 155 / 25%)",
          }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Shield className="size-6" style={{ color: "oklch(0.72 0.18 155)" }} />
            <h3
              className="text-lg font-bold"
              style={{ fontFamily: "Orbitron, sans-serif", color: "oklch(0.72 0.18 155)" }}
            >
              Your Security is Our Priority
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SECURITY_POINTS.map((point) => {
              const Icon = point.icon
              return (
                <div key={point.label} className="flex flex-col items-center gap-2">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: "oklch(0.72 0.18 155 / 12%)",
                      border: "1px solid oklch(0.72 0.18 155 / 25%)",
                    }}
                  >
                    <Icon className="size-5" style={{ color: "oklch(0.72 0.18 155)" }} />
                  </div>
                  <p className="text-xs text-muted-foreground text-center">{point.label}</p>
                </div>
              )
            })}
          </div>

          <p className="text-xs text-muted-foreground/60 mt-6">
            We partner with industry-leading security providers and conduct regular third-party audits to ensure your data stays safe.
          </p>
        </div>
      </div>
    </section>
  )
}
