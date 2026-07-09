import { Gamepad2, Globe, Bot } from "lucide-react"

const cards = [
  {
    icon: Gamepad2,
    title: "Play",
    tagline: "100+ browser games. Zero downloads.",
    description:
      "Jump into any game instantly from your browser. Arcade classics, puzzle games, strategy titles, card games, and multiplayer experiences — all waiting for you.",
    color: "oklch(0.52 0.28 295)",
    glow: "oklch(0.52 0.28 295 / 18%)",
    border: "oklch(0.52 0.28 295 / 35%)",
    bg: "oklch(0.52 0.28 295 / 8%)",
  },
  {
    icon: Globe,
    title: "Connect",
    tagline: "Build your gaming community.",
    description:
      "Join communities, chat with friends, share posts, and form guilds. GameVerse is where gamers come together — not just to play, but to belong.",
    color: "oklch(0.58 0.22 258)",
    glow: "oklch(0.58 0.22 258 / 18%)",
    border: "oklch(0.58 0.22 258 / 35%)",
    bg: "oklch(0.58 0.22 258 / 8%)",
  },
  {
    icon: Bot,
    title: "Discover",
    tagline: "AI that actually gets gaming.",
    description:
      "Get smart recommendations tailored to your playstyle, AI-generated bios, game creation tools, and an assistant that helps you explore what's next.",
    color: "oklch(0.69 0.15 210)",
    glow: "oklch(0.69 0.15 210 / 18%)",
    border: "oklch(0.69 0.15 210 / 35%)",
    bg: "oklch(0.69 0.15 210 / 8%)",
  },
]

export function WhyGameVerseSection() {
  return (
    <section id="why" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-purple">
            Why GameVerse
          </p>
          <h2 className="section-title gradient-text-purple mb-3">
            Everything in One Place
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            GameVerse is not just a game library. It's a full platform built for the future of gaming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                className="relative rounded-2xl p-8 flex flex-col gap-4 overflow-hidden group feature-zoom-card"
                style={{
                  background: card.bg,
                  border: `1px solid ${card.border}`,
                  backdropFilter: "blur(12px)",
                  boxShadow: `0 0 40px ${card.glow}`,
                }}
              >
                {/* Glow blob */}
                <div
                  className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 pointer-events-none"
                  style={{ background: `radial-gradient(circle, ${card.color}, transparent)` }}
                />

                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center relative z-10 feature-icon"
                  style={{
                    background: card.color.replace(")", " / 18%)"),
                    border: `1px solid ${card.color.replace(")", " / 40%)")}`,
                    boxShadow: `0 0 24px ${card.glow}`,
                  }}
                >
                  <Icon className="size-7" style={{ color: card.color }} />
                </div>

                <div className="relative z-10">
                  <h3
                    className="text-2xl font-black mb-1"
                    style={{ fontFamily: "Orbitron, sans-serif", color: card.color }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-sm font-semibold text-foreground mb-3">{card.tagline}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
