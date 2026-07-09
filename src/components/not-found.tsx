import { Gamepad2, Home, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{
        background: "linear-gradient(135deg, oklch(0.08 0.02 265), oklch(0.06 0.02 260))",
      }}
    >
      {/* Background stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl animate-pulse"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.28 295 / 20%), transparent)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl animate-pulse"
          style={{
            background: "radial-gradient(circle, oklch(0.58 0.22 258 / 15%), transparent)",
            animationDelay: "1.5s",
          }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full blur-2xl animate-pulse"
          style={{
            background: "radial-gradient(circle, oklch(0.65 0.25 320 / 10%), transparent)",
            animationDelay: "0.8s",
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-md">
        {/* Floating astronaut */}
        <div className="mb-6 animate-float">
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              boxShadow: "0 0 80px oklch(0.52 0.28 295 / 40%), 0 0 40px oklch(0.52 0.28 295 / 20%)",
            }}
          >
            <Gamepad2 className="size-12 text-white" />
          </div>
        </div>

        {/* Error code */}
        <div className="mb-4">
          <span
            className="text-6xl sm:text-7xl font-black"
            style={{
              fontFamily: "Orbitron, sans-serif",
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.58 0.22 258), oklch(0.65 0.25 320))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            404
          </span>
        </div>

        {/* Message */}
        <h1
          className="text-xl sm:text-2xl font-bold text-white mb-3"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Lost in Space
        </h1>
        <p className="text-white/50 text-sm mb-8 leading-relaxed">
          The page you're looking for has drifted into the void. It may have been moved, deleted, or never existed in this dimension.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            asChild
            size="lg"
            className="gap-2 font-bold"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              boxShadow: "0 0 30px oklch(0.52 0.28 295 / 30%)",
            }}
          >
            <a href="/">
              <Home className="size-4" />
              Return Home
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="gap-2 font-semibold"
            style={{
              borderColor: "oklch(0.58 0.22 258 / 50%)",
              color: "oklch(0.58 0.22 258)",
            }}
            onClick={() => window.history.back()}
          >
            <RotateCcw className="size-4" />
            Go Back
          </Button>
        </div>

        {/* Fun link */}
        <p className="text-white/30 text-xs mt-8">
          Or try playing a game on the <a href="/" className="text-neon-purple hover:underline">home page</a>
        </p>
      </div>
    </div>
  )
}
