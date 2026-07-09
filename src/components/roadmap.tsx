import { CheckCircle2, Hourglass, Clock, Rocket } from "lucide-react"

const phases = [
  {
    phase: "Phase 1",
    title: "Foundation",
    icon: CheckCircle2,
    status: "Completed",
    color: "oklch(0.72 0.18 155)",
    glow: "oklch(0.72 0.18 155 / 12%)",
    border: "oklch(0.72 0.18 155 / 40%)",
    items: ["Brand Identity", "Website", "Landing Page", "Waitlist"],
  },
  {
    phase: "Phase 2",
    title: "Core Platform",
    icon: Hourglass,
    status: "In Progress",
    color: "oklch(0.52 0.28 295)",
    glow: "oklch(0.52 0.28 295 / 12%)",
    border: "oklch(0.52 0.28 295 / 40%)",
    items: ["Authentication", "Profiles", "Games", "Communities"],
  },
  {
    phase: "Phase 3",
    title: "Intelligence",
    icon: Clock,
    status: "Planned",
    color: "oklch(0.58 0.22 258)",
    glow: "oklch(0.58 0.22 258 / 12%)",
    border: "oklch(0.58 0.22 258 / 40%)",
    items: ["AI", "Chat", "Events", "Leaderboards"],
  },
  {
    phase: "Phase 4",
    title: "Expansion",
    icon: Rocket,
    status: "Future",
    color: "oklch(0.65 0.25 320)",
    glow: "oklch(0.65 0.25 320 / 12%)",
    border: "oklch(0.65 0.25 320 / 40%)",
    items: ["Mobile App", "Desktop App", "API", "Creator Tools"],
  },
]

export function RoadmapSection() {
  return (
    <section id="roadmap" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-cyan">
            The Path Forward
          </p>
          <h2 className="section-title gradient-text-purple mb-3">Roadmap</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            A transparent look at what's done, what's in flight, and what's coming.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {phases.map((phase, index) => {
            const Icon = phase.icon
            return (
              <div
                key={phase.phase}
                className="card-zoom relative rounded-2xl p-6 flex flex-col gap-4 cursor-pointer"
                style={{
                  background: "var(--glass-surface)",
                  border: `1px solid ${phase.border}`,
                  backdropFilter: "blur(12px)",
                  boxShadow: `0 0 40px ${phase.glow}`,
                }}
              >
                {index < phases.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 -right-2.5 w-5 h-0.5"
                    style={{ background: `linear-gradient(90deg, ${phase.color.replace(")", " / 50%)")}, transparent)` }}
                  />
                )}

                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: phase.color.replace(")", " / 18%)"),
                      border: `1px solid ${phase.color.replace(")", " / 35%)")}`,
                    }}
                  >
                    <Icon className="size-4" style={{ color: phase.color }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-wider uppercase" style={{ color: phase.color }}>
                      {phase.phase}
                    </p>
                    <h3 className="text-sm font-bold text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                      {phase.title}
                    </h3>
                  </div>
                </div>

                <div
                  className="text-[10px] font-bold tracking-wider px-2 py-1 rounded-lg self-start"
                  style={{
                    background: phase.color.replace(")", " / 12%)"),
                    border: `1px solid ${phase.color.replace(")", " / 25%)")}`,
                    color: phase.color,
                  }}
                >
                  {phase.status}
                </div>

                <ul className="space-y-2">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <div
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: phase.color }}
                      />
                      <span className="text-muted-foreground text-xs">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
