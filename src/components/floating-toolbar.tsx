import { useState, useEffect } from "react"
import { ArrowUp, Moon, Sun, Settings } from "lucide-react"
import { useSiteSettings } from "@/components/site-settings"
import { useTheme } from "@/components/theme-provider"
import { SettingsPanel } from "@/components/site-settings"

export function FloatingToolbar() {
  const { settings } = useSiteSettings()
  const { theme, setTheme } = useTheme()
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)

  if (!showScrollTop) return null

  const btnStyle = {
    background: "var(--background)",
    border: `1px solid ${settings.accentColor.replace(")", " / 30%)")}`,
    boxShadow: `0 2px 12px ${settings.accentColor.replace(")", " / 12%)")}`,
  }

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 items-end">
        {/* Quick theme toggle */}
        <button
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-all hover:scale-110"
          style={btnStyle}
          title={isDark ? "Light mode" : "Dark mode"}
        >
          {isDark ? <Sun className="size-4 text-neon-gold" /> : <Moon className="size-4 text-neon-purple" />}
        </button>

        {/* Settings */}
        <button
          onClick={() => setSettingsOpen(true)}
          className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-all hover:scale-110"
          style={btnStyle}
          title="Settings"
        >
          <Settings className="size-4" />
        </button>

        {/* Scroll to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-lg"
          style={{ background: settings.accentColor, boxShadow: `0 0 20px ${settings.accentColor.replace(")", " / 40%)")}` }}
          title="Back to top"
        >
          <ArrowUp className="size-4 text-white" />
        </button>
      </div>

      <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  )
}
