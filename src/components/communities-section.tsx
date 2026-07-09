import { Users, MessageSquare, Hash, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const CLUBS = [
  { name: "Speedrun Central", members: "4.2k", category: "Competitive", icon: "⚡", color: "oklch(0.52 0.28 295)", online: 234 },
  { name: "Valorant India", members: "8.1k", category: "FPS", icon: "🎯", color: "oklch(0.65 0.25 320)", online: 812 },
  { name: "Puzzle Masters", members: "2.3k", category: "Puzzle", icon: "🧩", color: "oklch(0.69 0.15 210)", online: 91 },
  { name: "Retro Gamers", members: "5.7k", category: "Classic", icon: "👾", color: "oklch(0.78 0.18 65)", online: 341 },
  { name: "Anime Gamers", members: "9.4k", category: "Lifestyle", icon: "🌸", color: "oklch(0.65 0.25 320)", online: 1203 },
  { name: "Coding + Gaming", members: "3.1k", category: "Dev", icon: "💻", color: "oklch(0.72 0.18 155)", online: 128 },
]

const CHAT_MESSAGES = [
  { user: "SpeedRun_King", text: "Just broke 4,280 on Neon Blitz! 🏆", time: "2m", color: "oklch(0.52 0.28 295)" },
  { user: "NitroAce", text: "gg! I'm at 4,100, gonna grind tonight", time: "1m", color: "oklch(0.58 0.22 258)" },
  { user: "BladeX_99", text: "Anyone want to race in Pixel Racer?", time: "45s", color: "oklch(0.65 0.25 320)" },
  { user: "PixelHunter", text: "I'm in! Starting a lobby now 🎮", time: "12s", color: "oklch(0.69 0.15 210)" },
]

export function CommunitiesSection() {
  return (
    <section id="communities" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-blue">
            Play Together
          </p>
          <h2 className="section-title gradient-text-purple mb-3">Gaming Communities</h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            Find your people. Join clubs built around your favorite games, playstyle, and interests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: Club grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CLUBS.map((club) => (
              <div
                key={club.name}
                className="flex items-center gap-3 p-4 rounded-2xl cursor-pointer glass-zoom-card group"
                style={{ background: "var(--glass-surface)", border: "1px solid var(--glass-border-color)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ background: club.color.replace(")", " / 15%)"), border: `1px solid ${club.color.replace(")", " / 30%)")}` }}
                >
                  {club.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground truncate">{club.name}</p>
                  <p className="text-xs text-muted-foreground">{club.members} members</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: club.color.replace(")", " / 12%)"), color: club.color }}
                  >
                    {club.category}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: "oklch(0.72 0.18 155)", boxShadow: "0 0 4px oklch(0.72 0.18 155)" }}
                    />
                    {club.online} online
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Live chat preview */}
          <div className="lg:col-span-2">
            <div
              className="rounded-2xl overflow-hidden h-full flex flex-col"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid oklch(0.52 0.28 295 / 30%)",
                boxShadow: "0 0 30px oklch(0.52 0.28 295 / 8%)",
              }}
            >
              {/* Chat header */}
              <div
                className="px-4 py-3 border-b border-border flex items-center gap-2"
                style={{ background: "oklch(0.52 0.28 295 / 8%)" }}
              >
                <Hash className="size-4 text-neon-purple" />
                <span className="text-sm font-semibold text-foreground">speedrun-central</span>
                <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ boxShadow: "0 0 4px oklch(0.72 0.18 155)" }} />
                  234 online
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 space-y-4 overflow-hidden">
                {CHAT_MESSAGES.map((msg) => (
                  <div key={msg.user} className="flex items-start gap-2.5">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ background: msg.color }}
                    >
                      {msg.user[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold" style={{ color: msg.color }}>{msg.user}</span>
                        <span className="text-[10px] text-muted-foreground/50">{msg.time} ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground/50">
                  <div className="flex gap-0.5">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          background: "oklch(0.62 0.03 265)",
                          animation: `bounce 1.2s ${i * 0.15}s ease-in-out infinite`,
                        }}
                      />
                    ))}
                  </div>
                  PixelHunter is typing...
                </div>
              </div>

              {/* Chat input */}
              <div className="p-3 border-t border-border">
                <div
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-muted-foreground/50"
                  style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid var(--glass-border-color)" }}
                >
                  <MessageSquare className="size-3.5 text-neon-purple" />
                  <span>Join to chat...</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button
            size="lg"
            variant="outline"
            className="gap-2 font-semibold border-neon-blue/40 text-neon-blue hover:bg-neon-blue/10"
            onClick={() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Users className="size-5" />
            Join at Launch
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
      `}</style>
    </section>
  )
}
