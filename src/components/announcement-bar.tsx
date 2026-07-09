import { useEffect, useState } from "react"
import { Calendar, Rocket, Megaphone } from "lucide-react"

interface AnnouncementMessage {
  text: string
  highlight: string
  icon: typeof Calendar
  urgent?: boolean
}

const BETA_OPEN_DATE = new Date("2026-08-15T00:01:00+05:30")
const FEEDBACK_OPEN_DATE = new Date("2026-08-28T00:01:00+05:30")
const FEEDBACK_CLOSE_DATE = new Date("2026-11-30T23:59:00+05:30")
const BETA_CLOSE_DATE = new Date("2026-12-12T23:59:00+05:30")
const LAUNCH_DATE = new Date("2027-01-01T00:01:00+05:30")

function getAnnouncement(): AnnouncementMessage {
  const now = new Date()

  if (now < BETA_OPEN_DATE) {
    return {
      text: "Public Beta opens",
      highlight: "15 August 2026",
      icon: Rocket,
    }
  } else if (now >= BETA_OPEN_DATE && now < FEEDBACK_OPEN_DATE) {
    return {
      text: "Public Beta LIVE",
      highlight: "Feedback opens 28 Aug",
      icon: Megaphone,
      urgent: true,
    }
  } else if (now >= FEEDBACK_OPEN_DATE && now < FEEDBACK_CLOSE_DATE) {
    return {
      text: "Feedback Portal Open",
      highlight: "Share your ideas",
      icon: Megaphone,
      urgent: true,
    }
  } else if (now >= FEEDBACK_CLOSE_DATE && now < BETA_CLOSE_DATE) {
    return {
      text: "Beta Complete",
      highlight: "Launch: 1 January 2027",
      icon: Calendar,
    }
  } else if (now >= BETA_CLOSE_DATE && now < LAUNCH_DATE) {
    return {
      text: "Preparing for Launch",
      highlight: "1 January 2027",
      icon: Rocket,
      urgent: true,
    }
  } else {
    return {
      text: "GameVerse is Live!",
      highlight: "Welcome to gaming",
      icon: Rocket,
      urgent: true,
    }
  }
}

// HeroAnnouncementBadge - displayed in the hero section, not at the top
export function HeroAnnouncementBadge() {
  const [announcement] = useState(getAnnouncement)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const Icon = announcement.icon

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
      style={{
        background: announcement.urgent
          ? "linear-gradient(135deg, oklch(0.52 0.28 295 / 20%), oklch(0.45 0.25 280 / 15%))"
          : "var(--glass-surface)",
        border: announcement.urgent
          ? "1px solid oklch(0.52 0.28 295 / 40%)"
          : "1px solid var(--glass-border-color)",
        boxShadow: announcement.urgent ? "0 0 20px oklch(0.52 0.28 295 / 20%)" : "none",
      }}
    >
      <Icon
        className="size-3.5 shrink-0"
        style={{ color: announcement.urgent ? "oklch(0.72 0.22 295)" : "oklch(0.52 0.28 295)" }}
      />
      <span
        className="font-semibold"
        style={{ color: announcement.urgent ? "oklch(0.72 0.22 295)" : "var(--foreground)" }}
      >
        {announcement.text}
      </span>
      <span className="text-muted-foreground/60">•</span>
      <span
        className="font-bold"
        style={{ color: announcement.urgent ? "oklch(0.78 0.18 65)" : "oklch(0.72 0.18 155)" }}
      >
        {announcement.highlight}
      </span>
    </div>
  )
}

// Keep a minimal announcement bar for use in modals/other contexts
export function AnnouncementBar() {
  return null // Not used as a fixed bar anymore
}
