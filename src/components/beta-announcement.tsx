import { Wrench, Rocket, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BetaAnnouncementSectionProps {
  onOpenBetaModal?: () => void
}

export function BetaAnnouncementSection({ onOpenBetaModal }: BetaAnnouncementSectionProps) {
  return (
    <section id="beta-announcement" className="relative py-16 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-80 h-80 rounded-full opacity-[0.08] blur-3xl"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295), transparent)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-[0.06] blur-3xl"
          style={{ background: "radial-gradient(circle, oklch(0.72 0.18 155), transparent)" }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Main card */}
        <div
          className="rounded-2xl p-6 sm:p-8 text-center"
          style={{
            background: "var(--glass-surface)",
            border: "1px solid var(--glass-border-color)",
            boxShadow: "0 0 40px oklch(0.52 0.28 295 / 8%)",
          }}
        >
          {/* Beta badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-5"
            style={{
              background: "oklch(0.52 0.28 295 / 15%)",
              border: "1px solid oklch(0.52 0.28 295 / 30%)",
              color: "oklch(0.72 0.22 295)",
            }}
          >
            <Wrench className="size-4" />
            Public Beta Testing Phase
          </div>

          {/* Header */}
          <h2
            className="text-2xl sm:text-3xl font-black text-foreground mb-3"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Help Shape GameVerse
          </h2>

          {/* Description */}
          <p className="text-muted-foreground max-w-xl mx-auto mb-6 leading-relaxed">
            This is a <strong className="text-foreground">public beta website</strong> for testing before the official
            launch. Your feedback will help us build a better platform.
          </p>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-6">
            <div
              className="p-3 rounded-xl"
              style={{ background: "oklch(0.52 0.28 295 / 8%)", border: "1px solid oklch(0.52 0.28 295 / 15%)" }}
            >
              <p className="text-lg font-black" style={{ color: "oklch(0.52 0.28 295)", fontFamily: "Orbitron, sans-serif" }}>42%</p>
              <p className="text-[10px] text-muted-foreground">Complete</p>
            </div>
            <div
              className="p-3 rounded-xl"
              style={{ background: "oklch(0.72 0.18 155 / 8%)", border: "1px solid oklch(0.72 0.18 155 / 15%)" }}
            >
              <p className="text-lg font-black" style={{ color: "oklch(0.72 0.18 155)", fontFamily: "Orbitron, sans-serif" }}>Aug 15</p>
              <p className="text-[10px] text-muted-foreground">Beta Opens</p>
            </div>
            <div
              className="p-3 rounded-xl"
              style={{ background: "oklch(0.78 0.18 65 / 8%)", border: "1px solid oklch(0.78 0.18 65 / 15%)" }}
            >
              <p className="text-lg font-black" style={{ color: "oklch(0.78 0.18 65)", fontFamily: "Orbitron, sans-serif" }}>2027</p>
              <p className="text-[10px] text-muted-foreground">Launch</p>
            </div>
          </div>

          {/* CTA */}
          <Button
            size="lg"
            className="gap-2 font-bold"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              boxShadow: "0 0 20px oklch(0.52 0.28 295 / 25%)",
            }}
            onClick={onOpenBetaModal}
          >
            <Rocket className="size-5" />
            Learn More About Beta
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
