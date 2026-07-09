import { Button } from "@/components/ui/button"
import { MessageSquare, Users } from "lucide-react"

export function DiscordSection() {
  return (
    <section id="discord" className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div
          className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.28 295 / 12%), oklch(0.58 0.22 258 / 8%), oklch(0.69 0.15 210 / 6%))",
            border: "1px solid oklch(0.52 0.28 295 / 30%)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 0 80px oklch(0.52 0.28 295 / 12%), 0 0 160px oklch(0.58 0.22 258 / 8%)",
          }}
        >
          <div
            className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-20 pointer-events-none"
            style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295), transparent)" }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-15 pointer-events-none"
            style={{ background: "radial-gradient(circle, oklch(0.58 0.22 258), transparent)" }}
          />

          <div className="relative z-10">
            <div
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
              style={{
                background: "oklch(0.52 0.28 295 / 20%)",
                border: "1px solid oklch(0.52 0.28 295 / 40%)",
                boxShadow: "0 0 30px oklch(0.52 0.28 295 / 30%)",
              }}
            >
              <MessageSquare className="size-7 text-neon-purple" />
            </div>

            <h2 className="section-title mb-3 text-foreground">Join the Community</h2>
            <p className="mb-2 text-muted-foreground max-w-xl mx-auto">
              Join the official GameVerse Discord and become one of our{" "}
              <span className="text-foreground font-semibold">Founding Members</span>.
            </p>
            <div className="flex items-center justify-center gap-2 mb-7 text-sm text-muted-foreground">
              <Users className="size-4" />
              <span>Early members get exclusive founding roles and rewards</span>
            </div>

            <Button
              size="lg"
              className="gap-2 font-semibold px-10 h-11 animate-pulse-glow-purple"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              }}
              asChild
            >
              <a href="https://discord.gg/gameverse" target="_blank" rel="noopener noreferrer">
                <MessageSquare className="size-4" />
                Join Discord
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
