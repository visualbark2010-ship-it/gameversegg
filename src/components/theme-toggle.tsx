import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

function useIsDark() {
  const { theme } = useTheme()
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [theme])

  return isDark
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const isDark = useIsDark()

  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  const toggle = () => {
    if (theme === "dark" || (theme === "system" && isDark)) {
      setTheme("light")
    } else {
      setTheme("dark")
    }
  }

  return (
    <div className="fixed top-5 right-5 z-50">
      <Button
        variant="outline"
        size="icon"
        onClick={toggle}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="size-10 rounded-xl transition-all duration-300"
        style={{
          background: "var(--glass-surface)",
          borderColor: "var(--glass-border-color)",
          backdropFilter: "blur(12px)",
          boxShadow: isDark
            ? "0 0 20px oklch(0.52 0.28 295 / 20%)"
            : "0 2px 8px oklch(0 0 0 / 10%)",
        }}
      >
        {isDark ? (
          <Sun className="size-4 text-neon-cyan" />
        ) : (
          <Moon className="size-4 text-neon-purple" />
        )}
      </Button>
    </div>
  )
}
