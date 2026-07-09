import { useEffect, useState } from "react"
import { Shield, Zap, Eye, Award, Star, MessageSquare, Users, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"

const TOTAL_SPOTS = 5000

const benefits = [
  { icon: Shield, label: "Founder Badge", desc: "Exclusive badge on your profile forever", color: "oklch(0.78 0.18 65)" },
  { icon: Eye, label: "Early Access", desc: "First to play before the public launch", color: "oklch(0.52 0.28 295)" },
  { icon: Zap, label: "Beta Testing", desc: "Shape the platform with direct feedback", color: "oklch(0.69 0.15 210)" },
  { icon: Award, label: "Exclusive Border", desc: "Animated profile border only for founders", color: "oklch(0.65 0.25 320)" },
  { icon: MessageSquare, label: "Special Discord Role", desc: "Founding member role in our Discord", color: "oklch(0.58 0.22 258)" },
  { icon: Star, label: "Priority Username", desc: "Reserve your username before everyone else", color: "oklch(0.72 0.18 155)" },
]

export function FoundingMembersSection() {
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    async function fetchCount() {
      const { count: c } = await supabase
        .from("newsletter_subscribers")
        .select("*", { count: "exact", head: true })
      if (c !== null) setCount(c)
    }
    fetchCount()
  }, [])

  const joined = count ?? 0
  const remaining = Math.max(0, TOTAL_SPOTS - joined)
  const pct = Math.min(100, Math.round((joined / TOTAL_SPOTS) * 100))

  return (
    <section id="founding-members" className="relative py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase" style={{ color: "oklch(0.78 0.18 65)" }}>
            Limited Spots
          </p>
          <h2 className="section-title gradient-text-purple mb-3">Founding Members</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            The first 5,000 people to join the waitlist become Founding Members — with exclusive rewards that no one else will ever get.
          </p>
        </div>

        {/* Counter card */}
        <div
          className="rounded-3xl p-8 mb-8 text-center"
          style={{
            background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 10%), oklch(0.78 0.18 65 / 6%))",
            border: "1px solid oklch(0.52 0.28 295 / 30%)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 0 60px oklch(0.52 0.28 295 / 10%)",
          }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 mb-7">
            <div className="flex flex-col items-center">
              <div className="flex items-end gap-2">
                <span
                  className="text-5xl sm:text-6xl font-black tabular-nums"
                  style={{ fontFamily: "Orbitron, sans-serif", color: "oklch(0.52 0.28 295)" }}
                >
                  {joined.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Users className="size-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-medium">Founding Members Joined</span>
              </div>
            </div>

            <div
              className="hidden sm:block w-px h-16"
              style={{ background: "linear-gradient(180deg, transparent, var(--glass-border-color), transparent)" }}
            />

            <div className="flex flex-col items-center">
              <span
                className="text-5xl sm:text-6xl font-black tabular-nums"
                style={{ fontFamily: "Orbitron, sans-serif", color: "oklch(0.78 0.18 65)" }}
              >
                {remaining.toLocaleString()}
              </span>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Rocket className="size-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-medium">Spots Remaining</span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="max-w-sm mx-auto">
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>{pct}% filled</span>
              <span>{TOTAL_SPOTS.toLocaleString()} total spots</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "var(--glass-surface)" }}>
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${pct}%`,
                  background: "linear-gradient(90deg, oklch(0.52 0.28 295), oklch(0.78 0.18 65))",
                  boxShadow: "0 0 10px oklch(0.52 0.28 295 / 40%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {benefits.map((b) => {
            const Icon = b.icon
            return (
              <div
                key={b.label}
                className="flex items-start gap-3 p-4 rounded-2xl"
                style={{
                  background: "var(--glass-surface)",
                  border: "1px solid var(--glass-border-color)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    background: b.color.replace(")", " / 15%)"),
                    border: `1px solid ${b.color.replace(")", " / 30%)")}`,
                  }}
                >
                  <Icon className="size-4" style={{ color: b.color }} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{b.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{b.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="gap-2 font-semibold px-10 h-12 animate-pulse-glow-purple"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.28 280))",
            }}
            onClick={() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Rocket className="size-5" />
            Claim Your Spot
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Already {joined.toLocaleString()} gamers secured their founding member status
          </p>
        </div>
      </div>
    </section>
  )
}
