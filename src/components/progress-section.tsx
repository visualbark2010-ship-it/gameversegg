import { useEffect, useRef, useState } from "react"
import { supabase } from "@/lib/supabase"

interface ProgressItem {
  feature_name: string
  progress_value: number
  color: string
  display_order: number
}

const DEFAULT_PROGRESS: ProgressItem[] = [
  { feature_name: "Website", progress_value: 100, color: "oklch(0.72 0.18 155)", display_order: 1 },
  { feature_name: "Authentication", progress_value: 85, color: "oklch(0.52 0.28 295)", display_order: 2 },
  { feature_name: "Profiles", progress_value: 70, color: "oklch(0.58 0.22 258)", display_order: 3 },
  { feature_name: "Games", progress_value: 55, color: "oklch(0.69 0.15 210)", display_order: 4 },
  { feature_name: "Leaderboards", progress_value: 60, color: "oklch(0.65 0.25 320)", display_order: 5 },
  { feature_name: "Communities", progress_value: 35, color: "oklch(0.78 0.18 65)", display_order: 6 },
  { feature_name: "AI Assistant", progress_value: 25, color: "oklch(0.72 0.19 50)", display_order: 7 },
]

function AnimatedProgress({ value, color }: { value: number; color: string }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  const glowColor = color.replace(")", " / 40%)")

  useEffect(() => {
    const track = trackRef.current
    const indicator = indicatorRef.current
    if (!track || !indicator) return

    // Observe the track (always visible), not the indicator (starts off-screen)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay for stagger effect
          requestAnimationFrame(() => {
            indicator.style.transform = `translateX(-${100 - value}%)`
          })
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(track)
    return () => observer.disconnect()
  }, [value])

  return (
    <div
      ref={trackRef}
      className="relative h-3.5 w-full overflow-hidden rounded-full"
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
      }}
    >
      <div
        ref={indicatorRef}
        className="h-full w-full rounded-full transition-transform duration-1000 ease-out"
        style={{
          transform: "translateX(-100%)",
          background: `linear-gradient(90deg, ${color.replace(")", " / 80%)")}, ${color})`,
          boxShadow: `0 0 14px ${glowColor}, 0 0 4px ${glowColor}`,
        }}
      />
      {/* Shimmer overlay */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none animate-pulse"
        style={{
          background: "linear-gradient(90deg, transparent 0%, oklch(1 0 0 / 15%) 50%, transparent 100%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 2s linear infinite",
        }}
      />
    </div>
  )
}

export function ProgressSection() {
  const [progressItems, setProgressItems] = useState<ProgressItem[]>(DEFAULT_PROGRESS)
  const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })

  useEffect(() => {
    supabase
      .from("site_progress")
      .select("*")
      .order("display_order", { ascending: true })
      .then(({ data }) => {
        if (data && data.length > 0) {
          setProgressItems(data as ProgressItem[])
        }
      })
  }, [])

  return (
    <section id="progress" className="relative py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-blue">
            Behind the Scenes
          </p>
          <h2 className="section-title gradient-text-purple mb-3">
            Live Development
          </h2>
          <p className="text-muted-foreground">
            We build in public. Here's where we are right now.
          </p>
        </div>

        <div
          className="rounded-3xl p-7 sm:p-10 space-y-7 glass-card"
          style={{ boxShadow: "0 0 60px oklch(0.52 0.28 295 / 8%)" }}
        >
          {progressItems.map((item) => (
            <div key={item.feature_name} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span
                  className="text-sm font-semibold tracking-wide text-foreground"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  {item.feature_name}
                </span>
                <span
                  className="text-sm font-bold tabular-nums"
                  style={{ color: item.color }}
                >
                  {item.progress_value}%
                </span>
              </div>
              <AnimatedProgress value={item.progress_value} color={item.color} />
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground/60 flex items-center justify-center gap-1.5">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ background: "oklch(0.72 0.18 155)", boxShadow: "0 0 6px oklch(0.72 0.18 155)" }}
          />
          Last updated: {today}
        </p>
      </div>
    </section>
  )
}
