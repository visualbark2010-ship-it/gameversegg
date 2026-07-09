import { useState } from "react"
import { Wand2, Sparkles, Gamepad2, Clock, Stars, Rocket, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const EXAMPLE_PROMPTS = [
  { text: "Fast racing with zombies", icon: "🏎️" },
  { text: "Puzzle game in space", icon: "🌌" },
  { text: "Medieval tower defense", icon: "🏰" },
  { text: "Rhythm game with neon visuals", icon: "🎵" },
]

const GENERATED_PREVIEW = {
  title: "Zombie Drift",
  genre: "Arcade Racing",
  tagline: "Outrun the apocalypse",
  features: ["Procedural tracks", "Vehicle upgrades", "Survival mode", "Local co-op"],
  artStyle: "Cel-shaded neon horror",
  platforms: ["Browser", "Mobile"],
  playTime: "5-15 min",
}

export function AIGameGenerator() {
  const [prompt, setPrompt] = useState("")
  const [generating, setGenerating] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const handleGenerate = () => {
    if (!prompt.trim()) return
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      setShowResult(true)
    }, 2000)
  }

  return (
    <section id="ai-generator" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4"
            style={{
              background: "linear-gradient(135deg, oklch(0.65 0.25 320 / 12%), oklch(0.52 0.28 295 / 8%))",
              border: "1px solid oklch(0.65 0.25 320 / 30%)",
              color: "oklch(0.65 0.25 320)",
            }}
          >
            <Wand2 className="size-4" />
            Coming Soon
          </div>
          <h2 className="section-title mb-3" style={{ color: "oklch(0.65 0.25 320)" }}>
            AI Game Generator
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground">
            Describe your dream game. Our AI will generate a playable concept — mechanics, visuals, and all.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Input Panel */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid oklch(0.65 0.25 320 / 25%)",
              boxShadow: "0 0 40px oklch(0.65 0.25 320 / 6%)",
            }}
          >
            <div
              className="px-5 py-3 border-b border-border flex items-center gap-2"
              style={{ background: "oklch(0.65 0.25 320 / 5%)" }}
            >
              <Wand2 className="size-4" style={{ color: "oklch(0.65 0.25 320)" }} />
              <span className="text-sm font-semibold text-foreground">Describe Your Game</span>
            </div>

            <div className="p-5">
              <div
                className="rounded-xl p-4 mb-4"
                style={{
                  background: "oklch(1 0 0 / 5%)",
                  border: `1px solid ${prompt ? "oklch(0.65 0.25 320 / 40%)" : "var(--glass-border-color)"}`,
                }}
              >
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A fast-paced racing game where you escape zombies on neon-lit highways..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none"
                  rows={4}
                />
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {EXAMPLE_PROMPTS.map((ex) => (
                  <button
                    key={ex.text}
                    onClick={() => setPrompt(ex.text)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-muted-foreground hover:text-foreground transition-colors"
                    style={{
                      background: "oklch(1 0 0 / 5%)",
                      border: "1px solid var(--glass-border-color)",
                    }}
                  >
                    <span>{ex.icon}</span>
                    {ex.text}
                  </button>
                ))}
              </div>

              <Button
                size="lg"
                className="w-full gap-2 font-semibold"
                style={{
                  background: "linear-gradient(135deg, oklch(0.65 0.25 320), oklch(0.52 0.28 295))",
                  opacity: !prompt.trim() || generating ? 0.5 : 1,
                }}
                disabled={!prompt.trim() || generating}
                onClick={handleGenerate}
              >
                {generating ? (
                  <>
                    <div
                      className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"
                    />
                    Generating concept...
                  </>
                ) : (
                  <>
                    <Sparkles className="size-5" />
                    Generate Game Concept
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Result Preview */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <div
              className="px-5 py-3 border-b border-border flex items-center gap-2"
              style={{ background: "oklch(1 0 0 / 3%)" }}
            >
              <Gamepad2 className="size-4 text-neon-purple" />
              <span className="text-sm font-semibold text-foreground">
                {showResult ? "Generated Concept" : "AI Output Preview"}
              </span>
            </div>

            <div className="p-5">
              {showResult ? (
                <div>
                  {/* Game Header */}
                  <div
                    className="rounded-xl p-4 mb-4 flex items-center gap-4"
                    style={{
                      background: "linear-gradient(135deg, oklch(0.65 0.25 320 / 15%), oklch(0.52 0.28 295 / 8%))",
                      border: "1px solid oklch(0.65 0.25 320 / 30%)",
                    }}
                  >
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl"
                      style={{ background: "oklch(0.65 0.25 320 / 20%)" }}
                    >
                      🧟
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                        {GENERATED_PREVIEW.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">{GENERATED_PREVIEW.tagline}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: "oklch(0.52 0.28 295 / 15%)", color: "oklch(0.52 0.28 295)" }}
                        >
                          {GENERATED_PREVIEW.genre}
                        </span>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Clock className="size-3" />
                          {GENERATED_PREVIEW.playTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {GENERATED_PREVIEW.features.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground"
                        style={{ background: "oklch(1 0 0 / 5%)" }}
                      >
                        <Stars className="size-3 text-neon-cyan" />
                        {f}
                      </div>
                    ))}
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <div
                      className="text-[10px] px-2.5 py-1 rounded-full"
                      style={{ background: "oklch(1 0 0 / 5%)", border: "1px solid var(--glass-border-color)" }}
                    >
                      Style: {GENERATED_PREVIEW.artStyle}
                    </div>
                    {GENERATED_PREVIEW.platforms.map((p) => (
                      <div
                        key={p}
                        className="text-[10px] px-2.5 py-1 rounded-full text-neon-blue"
                        style={{ background: "oklch(0.58 0.22 258 / 10%)" }}
                      >
                        {p}
                      </div>
                    ))}
                  </div>

                  <Button
                    size="sm"
                    className="w-full gap-1.5"
                    variant="outline"
                    style={{ borderColor: "oklch(0.65 0.25 320 / 40%)", color: "oklch(0.65 0.25 320)" }}
                    onClick={() => {
                      setShowResult(false)
                      setPrompt("")
                    }}
                  >
                    <Rocket className="size-4" />
                    Request Full Build
                    <ChevronRight className="size-3" />
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{
                      background: "linear-gradient(135deg, oklch(0.65 0.25 320 / 15%), oklch(0.52 0.28 295 / 8%))",
                    }}
                  >
                    <Wand2 className="size-7" style={{ color: "oklch(0.65 0.25 320)" }} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Enter a prompt to see your game concept
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
