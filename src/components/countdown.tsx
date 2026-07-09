import { useEffect, useState } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const LAUNCH_DATE = new Date("2027-01-01T00:00:00Z")

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, LAUNCH_DATE.getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative flex items-center justify-center w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl"
        style={{
          background: "var(--glass-surface)",
          border: "1px solid var(--glass-border-color)",
          boxShadow: "0 0 24px oklch(0.52 0.28 295 / 12%), inset 0 1px 0 oklch(1 0 0 / 8%)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          className="absolute inset-0 rounded-2xl opacity-25"
          style={{
            background: "linear-gradient(135deg, oklch(0.52 0.28 295 / 20%), oklch(0.58 0.22 258 / 20%))",
          }}
        />
        <span
          className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-black tabular-nums text-foreground"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
        {label}
      </span>
    </div>
  )
}

function Separator() {
  return (
    <div className="flex flex-col items-center gap-2 self-center pb-5">
      <div className="w-1 h-1 rounded-full animate-pulse bg-neon-purple" />
      <div className="w-1 h-1 rounded-full animate-pulse bg-neon-purple" style={{ animationDelay: "0.3s" }} />
    </div>
  )
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft())

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="countdown" className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-cyan">
          Launch Countdown
        </p>
        <h2 className="section-title mb-10 gradient-text-purple">Launch In</h2>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          <CountdownUnit value={timeLeft.days} label="Days" />
          <Separator />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <Separator />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <Separator />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </div>

        <p className="mt-8 text-muted-foreground text-sm">
          Launching{" "}
          <span className="text-foreground font-medium">January 1, 2027</span>
          {" "}— be part of the founding community
        </p>
      </div>
    </section>
  )
}
