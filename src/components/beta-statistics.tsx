import { useEffect, useState } from "react"
import {
  Users,
  Gamepad2,
  Globe,
  MessageSquare,
  Clock,
  MapPin,
} from "lucide-react"
import { supabase } from "@/lib/supabase"

interface Statistics {
  users_registered: number
  games_available: number
  communities_created: number
  feedback_received: number
  countries_joined: number
  hours_played: number
}

const STATS_CONFIG = [
  {
    key: "users_registered" as const,
    label: "Users Registered",
    icon: Users,
    color: "oklch(0.52 0.28 295)",
    suffix: "",
  },
  {
    key: "games_available" as const,
    label: "Games Available",
    icon: Gamepad2,
    color: "oklch(0.58 0.22 258)",
    suffix: "",
  },
  {
    key: "communities_created" as const,
    label: "Communities",
    icon: Users,
    color: "oklch(0.69 0.15 210)",
    suffix: "",
  },
  {
    key: "feedback_received" as const,
    label: "Feedback Received",
    icon: MessageSquare,
    color: "oklch(0.65 0.25 320)",
    suffix: "",
  },
  {
    key: "countries_joined" as const,
    label: "Countries",
    icon: MapPin,
    color: "oklch(0.72 0.18 155)",
    suffix: "",
  },
  {
    key: "hours_played" as const,
    label: "Hours Played",
    icon: Clock,
    color: "oklch(0.78 0.18 65)",
    suffix: "",
  },
]

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M"
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K"
  }
  return num.toLocaleString()
}

function AnimatedCounter({ value, color }: { value: number; color: string }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    const interval = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplay(value)
        clearInterval(interval)
      } else {
        setDisplay(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(interval)
  }, [value])

  return (
    <span
      className="text-3xl sm:text-4xl font-black tabular-nums"
      style={{ color, fontFamily: "Orbitron, sans-serif" }}
    >
      {formatNumber(display)}
    </span>
  )
}

export function BetaStatisticsSection() {
  const [stats, setStats] = useState<Statistics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      const { data } = await supabase
        .from("beta_statistics")
        .select("*")
        .single()
      if (data) {
        setStats(data as Statistics)
      }
      setLoading(false)
    }
    fetchStats()
  }, [])

  if (loading) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {STATS_CONFIG.map((s) => (
              <div
                key={s.key}
                className="h-32 rounded-2xl animate-pulse"
                style={{ background: "var(--glass-surface)" }}
              />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "oklch(0.72 0.18 155 / 15%)",
              border: "1px solid oklch(0.72 0.18 155 / 30%)",
              color: "oklch(0.72 0.18 155)",
            }}
          >
            <Globe className="size-4" />
            Live Statistics
          </div>
          <h2
            className="text-2xl sm:text-3xl font-black text-foreground mb-2"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Beta Statistics
          </h2>
          <p className="text-muted-foreground text-sm">
            Real-time numbers from the GameVerse beta
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS_CONFIG.map((stat) => {
            const Icon = stat.icon
            const value = stats?.[stat.key] || 0

            return (
              <div
                key={stat.key}
                className="rounded-2xl p-5 text-center card-zoom"
                style={{
                  background: `${stat.color.replace(")", " / 8%)")}`,
                  border: `1px solid ${stat.color.replace(")", " / 18%)")}`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                  style={{
                    background: `${stat.color.replace(")", " / 15%)")}`,
                    border: `1px solid ${stat.color.replace(")", " / 25%)")}`,
                  }}
                >
                  <Icon className="size-5" style={{ color: stat.color }} />
                </div>
                <AnimatedCounter value={value} color={stat.color} />
                <p className="text-xs text-muted-foreground mt-2">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function BetaStatsWidget() {
  const [stats, setStats] = useState({ users_registered: 0, hours_played: 0 })

  useEffect(() => {
    async function fetchStats() {
      const { data } = await supabase
        .from("beta_statistics")
        .select("users_registered, hours_played")
        .single()
      if (data) setStats(data as { users_registered: number; hours_played: number })
    }
    fetchStats()
  }, [])

  return (
    <div className="flex items-center gap-3">
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
        style={{
          background: "oklch(0.52 0.28 295 / 10%)",
          border: "1px solid oklch(0.52 0.28 295 / 20%)",
        }}
      >
        <Users className="size-3.5" style={{ color: "oklch(0.52 0.28 295)" }} />
        <span className="text-xs font-bold" style={{ color: "oklch(0.52 0.28 295)" }}>
          {formatNumber(stats.users_registered)}
        </span>
      </div>
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
        style={{
          background: "oklch(0.72 0.18 155 / 10%)",
          border: "1px solid oklch(0.72 0.18 155 / 20%)",
        }}
      >
        <Clock className="size-3.5" style={{ color: "oklch(0.72 0.18 155)" }} />
        <span className="text-xs font-bold" style={{ color: "oklch(0.72 0.18 155)" }}>
          {formatNumber(stats.hours_played)} hrs
        </span>
      </div>
    </div>
  )
}
