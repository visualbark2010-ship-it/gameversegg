import { useState, useEffect, createContext, useContext, useCallback, useRef } from "react"
import {
  Settings as SettingsIcon,
  Palette,
  Sparkles,
  Gamepad2,
  Check,
  RotateCcw,
  X,
  Type,
  Monitor,
  Bell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

// ─── Types ─────────────────────────────────────────────────────────────────

export interface SiteSettings {
  playerName: string
  accentColor: string
  theme: string
  animationsEnabled: boolean
  particlesEnabled: boolean
  cursorEffectsEnabled: boolean
  cursorStyle: "glow" | "minimal" | "trail" | "neon" | "retro" | "dot" | "ring" | "cyber" | "energy" | "gaming" | "crosshair" | "galaxy"
  cursorSize: "small" | "normal" | "large"
  cursorTrailIntensity: number
  soundEnabled: boolean
  fontSize: "small" | "normal" | "large" | "xlarge"
  layoutDensity: "compact" | "normal" | "spacious"
  notificationsEnabled: boolean
}

const DEFAULT_SETTINGS: SiteSettings = {
  playerName: "",
  accentColor: "oklch(0.52 0.28 295)",
  theme: "cyber-purple",
  animationsEnabled: true,
  particlesEnabled: true,
  cursorEffectsEnabled: true,
  cursorStyle: "glow",
  cursorSize: "normal",
  cursorTrailIntensity: 50,
  soundEnabled: false,
  fontSize: "normal",
  layoutDensity: "normal",
  notificationsEnabled: true,
}

// ─── Context ────────────────────────────────────────────────────────────────

interface SettingsContextValue {
  settings: SiteSettings
  updateSettings: (updates: Partial<SiteSettings>) => void
  resetSettings: () => void
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  updateSettings: () => {},
  resetSettings: () => {},
})

export function useSiteSettings() {
  return useContext(SettingsContext)
}

const THEME_BACKGROUNDS: Record<string, { bg: string; card: string; fg: string }> = {
  "cyber-purple": { bg: "oklch(0.08 0.025 265)", card: "oklch(0.11 0.02 270)", fg: "oklch(0.96 0 0)" },
  "neon-blue": { bg: "oklch(0.07 0.025 250)", card: "oklch(0.1 0.02 255)", fg: "oklch(0.96 0 0)" },
  "retro-orange": { bg: "oklch(0.09 0.04 50)", card: "oklch(0.12 0.04 55)", fg: "oklch(0.96 0 0)" },
  "arcade-pink": { bg: "oklch(0.07 0.04 320)", card: "oklch(0.1 0.04 315)", fg: "oklch(0.96 0 0)" },
  "matrix-green": { bg: "oklch(0.06 0.04 145)", card: "oklch(0.09 0.04 150)", fg: "oklch(0.75 0.15 155)" },
  "cyan-dream": { bg: "oklch(0.07 0.02 200)", card: "oklch(0.1 0.02 205)", fg: "oklch(0.96 0 0)" },
  "sunset-zone": { bg: "oklch(0.09 0.04 45)", card: "oklch(0.12 0.04 50)", fg: "oklch(0.96 0 0)" },
  "blood-moon": { bg: "oklch(0.07 0.04 25)", card: "oklch(0.1 0.04 30)", fg: "oklch(0.96 0 0)" },
  "galaxy": { bg: "oklch(0.06 0.025 275)", card: "oklch(0.09 0.02 280)", fg: "oklch(0.96 0 0)" },
  "aurora": { bg: "oklch(0.05 0.025 180)", card: "oklch(0.08 0.02 185)", fg: "oklch(0.7 0.15 190)" },
  "midnight": { bg: "oklch(0.04 0.01 260)", card: "oklch(0.07 0.01 265)", fg: "oklch(0.96 0 0)" },
  "crimson": { bg: "oklch(0.07 0.03 15)", card: "oklch(0.1 0.03 20)", fg: "oklch(0.96 0 0)" },
  "emerald": { bg: "oklch(0.06 0.035 155)", card: "oklch(0.09 0.03 160)", fg: "oklch(0.7 0.1 165)" },
  "ocean": { bg: "oklch(0.06 0.025 230)", card: "oklch(0.09 0.02 235)", fg: "oklch(0.96 0 0)" },
  "arctic": { bg: "oklch(0.11 0.01 240)", card: "oklch(0.14 0.01 245)", fg: "oklch(0.15 0.02 260)" },
  "amoled": { bg: "oklch(0 0 0)", card: "oklch(0.02 0 0 0)", fg: "oklch(0.96 0 0)" },
}

// ─── Provider ───────────────────────────────────────────────────────────────

export function SiteSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const saved = localStorage.getItem("gameverse_settings")
      if (saved) return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
    } catch {}
    return DEFAULT_SETTINGS
  })

  const settingsRef = useRef(settings)
  settingsRef.current = settings

  const applyThemeBackground = useCallback(() => {
    const root = document.documentElement
    const isDark = root.classList.contains("dark")
    const currentSettings = settingsRef.current
    const themeConfig = THEME_BACKGROUNDS[currentSettings.theme]

    if (isDark && themeConfig) {
      root.style.setProperty("--background", themeConfig.bg)
      root.style.setProperty("--card", themeConfig.card)
      root.style.setProperty("--foreground", themeConfig.fg)
      root.style.setProperty("--sidebar", themeConfig.bg)
    } else if (!isDark) {
      // Reset to CSS defaults in light mode
      root.style.removeProperty("--background")
      root.style.removeProperty("--card")
      root.style.removeProperty("--foreground")
      root.style.removeProperty("--sidebar")
    }
  }, [])

  // Watch for dark class changes and re-apply theme background
  useEffect(() => {
    const root = document.documentElement
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          applyThemeBackground()
        }
      })
    })
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [applyThemeBackground])

  // Persist to localStorage and apply CSS vars whenever settings change
  useEffect(() => {
    localStorage.setItem("gameverse_settings", JSON.stringify(settings))

    const root = document.documentElement

    // Apply accent color as a CSS variable
    root.style.setProperty("--user-accent", settings.accentColor)

    // Apply theme via data attribute for full visual transformation
    root.setAttribute("data-theme", settings.theme)

    // Apply theme background
    applyThemeBackground()

    // Apply font size globally - this scales all rem values
    const fontSizeMap: Record<string, string> = { small: "14px", normal: "16px", large: "18px", xlarge: "20px" }
    root.style.setProperty("--base-font-size", fontSizeMap[settings.fontSize])
    // Also set on html element for inheritance
    document.documentElement.style.fontSize = fontSizeMap[settings.fontSize]

    // Apply layout density spacing - multiply padding/margins
    const densityMap: Record<string, string> = { compact: "0.75", normal: "1", spacious: "1.35" }
    root.style.setProperty("--density-scale", densityMap[settings.layoutDensity])

    // Toggle animations
    if (!settings.animationsEnabled) {
      root.style.setProperty("--tw-animate-duration", "0s")
      root.classList.add("reduce-motion")
    } else {
      root.style.removeProperty("--tw-animate-duration")
      root.classList.remove("reduce-motion")
    }

    // Dispatch custom event for components to react
    window.dispatchEvent(new CustomEvent("gameverse:settings-change", { detail: settings }))
  }, [settings, applyThemeBackground])

  const updateSettings = useCallback((updates: Partial<SiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }))
  }, [])

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS)
  }, [])

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}

// ─── Config ─────────────────────────────────────────────────────────────────

const ACCENT_COLORS = [
  { name: "Neon Purple", color: "oklch(0.52 0.28 295)" },
  { name: "Electric Blue", color: "oklch(0.58 0.22 258)" },
  { name: "Cyber Cyan", color: "oklch(0.69 0.15 210)" },
  { name: "Hot Pink", color: "oklch(0.65 0.25 320)" },
  { name: "Retro Gold", color: "oklch(0.78 0.18 65)" },
  { name: "Neon Green", color: "oklch(0.72 0.18 155)" },
  { name: "Sunset Orange", color: "oklch(0.72 0.19 50)" },
  { name: "Arcade Red", color: "oklch(0.62 0.22 25)" },
  { name: "Vaporwave", color: "oklch(0.6 0.24 330)" },
  { name: "Matrix", color: "oklch(0.55 0.3 135)" },
  { name: "Arctic", color: "oklch(0.65 0.18 220)" },
  { name: "Lava", color: "oklch(0.58 0.28 20)" },
]

const SITE_THEMES = [
  { name: "Cyber Purple", value: "cyber-purple", accent: "oklch(0.52 0.28 295)", bg: "oklch(0.08 0.02 265)" },
  { name: "Neon Blue", value: "neon-blue", accent: "oklch(0.58 0.22 258)", bg: "oklch(0.08 0.02 250)" },
  { name: "Retro Orange", value: "retro-orange", accent: "oklch(0.72 0.19 50)", bg: "oklch(0.10 0.04 50)" },
  { name: "Arcade Pink", value: "arcade-pink", accent: "oklch(0.65 0.25 320)", bg: "oklch(0.08 0.04 320)" },
  { name: "Matrix Green", value: "matrix-green", accent: "oklch(0.72 0.18 155)", bg: "oklch(0.06 0.04 120)" },
  { name: "Cyan Dream", value: "cyan-dream", accent: "oklch(0.69 0.15 210)", bg: "oklch(0.08 0.02 200)" },
  { name: "Sunset Zone", value: "sunset-zone", accent: "oklch(0.78 0.18 65)", bg: "oklch(0.10 0.04 40)" },
  { name: "Blood Moon", value: "blood-moon", accent: "oklch(0.62 0.22 25)", bg: "oklch(0.08 0.04 25)" },
  { name: "Galaxy", value: "galaxy", accent: "oklch(0.6 0.24 280)", bg: "oklch(0.06 0.02 270)" },
  { name: "Aurora", value: "aurora", accent: "oklch(0.65 0.2 180)", bg: "oklch(0.05 0.02 200)" },
  { name: "Midnight", value: "midnight", accent: "oklch(0.45 0.15 260)", bg: "oklch(0.04 0.01 260)" },
  { name: "Crimson", value: "crimson", accent: "oklch(0.55 0.22 15)", bg: "oklch(0.08 0.03 15)" },
  { name: "Emerald", value: "emerald", accent: "oklch(0.65 0.2 160)", bg: "oklch(0.06 0.03 160)" },
  { name: "Ocean", value: "ocean", accent: "oklch(0.55 0.18 230)", bg: "oklch(0.06 0.02 230)" },
  { name: "Arctic", value: "arctic", accent: "oklch(0.78 0.08 240)", bg: "oklch(0.12 0.01 240)" },
  { name: "AMOLED", value: "amoled", accent: "oklch(0.52 0.28 295)", bg: "oklch(0 0 0)" },
]

const CURSOR_STYLES = [
  { name: "Glow", value: "glow", icon: "✨", desc: "Classic glowing ring" },
  { name: "Minimal", value: "minimal", icon: "·", desc: "Small clean dot" },
  { name: "Dot", value: "dot", icon: "•", desc: "Simple dot cursor" },
  { name: "Trail", value: "trail", icon: "〜", desc: "Long particle trail" },
  { name: "Neon", value: "neon", icon: "◈", desc: "Large intense glow" },
  { name: "Retro", value: "retro", icon: "◉", desc: "Classic arcade style" },
  { name: "Cyber", value: "cyber", icon: "⬡", desc: "Cyberpunk hexagon" },
  { name: "Ring", value: "ring", icon: "○", desc: "Simple ring only" },
  { name: "Energy", value: "energy", icon: "⚡", desc: "Electric energy field" },
  { name: "Gaming", value: "gaming", icon: "🎮", desc: "Crosshair gaming style" },
  { name: "Crosshair", value: "crosshair", icon: "⊕", desc: "Precision crosshair" },
  { name: "Galaxy", value: "galaxy", icon: "🌌", desc: "Cosmic star trail" },
]

const CURSOR_SIZES = [
  { name: "Small", value: "small" },
  { name: "Normal", value: "normal" },
  { name: "Large", value: "large" },
]

// ─── Toggle Row ─────────────────────────────────────────────────────────────

function ToggleRow({
  icon: Icon,
  label,
  desc,
  enabled,
  onChange,
  accentColor,
}: {
  icon: React.ElementType
  label: string
  desc: string
  enabled: boolean
  onChange: (v: boolean) => void
  accentColor: string
}) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className="w-full flex items-center justify-between p-3 rounded-xl transition-all text-left"
      style={{
        background: "oklch(1 0 0 / 4%)",
        border: `1px solid ${enabled ? accentColor.replace(")", " / 30%)") : "var(--glass-border-color)"}`,
      }}
    >
      <div className="flex items-center gap-2.5">
        <Icon className="size-4 shrink-0" style={{ color: enabled ? accentColor : "var(--muted-foreground)" }} />
        <div>
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
      {/* Custom toggle */}
      <div
        className="w-10 h-5 rounded-full relative shrink-0 transition-all duration-200"
        style={{ background: enabled ? accentColor : "oklch(0.3 0.02 265)" }}
      >
        <div
          className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200"
          style={{ left: enabled ? "1.375rem" : "0.125rem" }}
        />
      </div>
    </button>
  )
}

// ─── Settings Panel ─────────────────────────────────────────────────────────

export function SettingsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { settings, updateSettings, resetSettings } = useSiteSettings()
  const [activeTab, setActiveTab] = useState<"general" | "appearance" | "advanced">("general")

  if (!open) return null

  const tabs = [
    { id: "general" as const, label: "General", icon: Gamepad2 },
    { id: "appearance" as const, label: "Look", icon: Palette },
    { id: "advanced" as const, label: "More", icon: Monitor },
  ]

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 75%)", backdropFilter: "blur(8px)" }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        style={{
          background: "var(--background)",
          border: "1px solid var(--glass-border-color)",
          boxShadow: `0 0 60px ${settings.accentColor.replace(")", " / 12%)")}`,
        }}
      >
        {/* Header */}
        <div
          className="px-5 py-4 flex items-center justify-between border-b"
          style={{ borderColor: "var(--glass-border-color)", background: settings.accentColor.replace(")", " / 5%)") }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: settings.accentColor.replace(")", " / 15%)"), border: `1px solid ${settings.accentColor.replace(")", " / 30%)")}` }}
            >
              <SettingsIcon className="size-4" style={{ color: settings.accentColor }} />
            </div>
            <h3 className="text-base font-black text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
              Settings
            </h3>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
            <X className="size-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex border-b" style={{ borderColor: "var(--glass-border-color)" }}>
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all"
                style={{
                  color: isActive ? settings.accentColor : "var(--muted-foreground)",
                  borderBottom: isActive ? `2px solid ${settings.accentColor}` : "2px solid transparent",
                  background: isActive ? settings.accentColor.replace(")", " / 5%)") : "transparent",
                }}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        <div className="p-5 space-y-4 max-h-[65vh] overflow-y-auto">
          {/* ── General ── */}
          {activeTab === "general" && (
            <>
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Gamepad2 className="size-4" style={{ color: settings.accentColor }} />
                  Player Name
                </Label>
                <Input
                  value={settings.playerName}
                  onChange={(e) => updateSettings({ playerName: e.target.value })}
                  placeholder="Enter your gamer tag..."
                  className="bg-transparent"
                />
                <p className="text-xs text-muted-foreground">Used on game leaderboards</p>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Type className="size-4" style={{ color: settings.accentColor }} />
                  Font Size
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {(["small", "normal", "large", "xlarge"] as const).map((size) => (
                    <button
                      key={size}
                      onClick={() => updateSettings({ fontSize: size })}
                      className="py-2 rounded-lg text-sm font-medium capitalize transition-all"
                      style={{
                        background: settings.fontSize === size ? settings.accentColor.replace(")", " / 15%)") : "oklch(1 0 0 / 5%)",
                        border: `1px solid ${settings.fontSize === size ? settings.accentColor.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
                        color: settings.fontSize === size ? settings.accentColor : "var(--muted-foreground)",
                      }}
                    >
                      {size === "xlarge" ? "XL" : size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Monitor className="size-4" style={{ color: settings.accentColor }} />
                  Layout Density
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  {(["compact", "normal", "spacious"] as const).map((density) => (
                    <button
                      key={density}
                      onClick={() => updateSettings({ layoutDensity: density })}
                      className="py-2 rounded-lg text-sm font-medium capitalize transition-all"
                      style={{
                        background: settings.layoutDensity === density ? settings.accentColor.replace(")", " / 15%)") : "oklch(1 0 0 / 5%)",
                        border: `1px solid ${settings.layoutDensity === density ? settings.accentColor.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
                        color: settings.layoutDensity === density ? settings.accentColor : "var(--muted-foreground)",
                      }}
                    >
                      {density}
                    </button>
                  ))}
                </div>
              </div>

              <ToggleRow
                icon={Bell}
                label="Notifications"
                desc="Get notified about launch and updates"
                enabled={settings.notificationsEnabled}
                onChange={(v) => updateSettings({ notificationsEnabled: v })}
                accentColor={settings.accentColor}
              />
            </>
          )}

          {/* ── Appearance ── */}
          {activeTab === "appearance" && (
            <>
              <div className="space-y-3">
                <Label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Palette className="size-4" style={{ color: settings.accentColor }} />
                  Site Theme
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  {SITE_THEMES.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => updateSettings({ theme: t.value, accentColor: t.accent })}
                      className="flex items-center gap-2 p-2.5 rounded-xl transition-all"
                      style={{
                        background: settings.theme === t.value ? t.accent.replace(")", " / 15%)") : "oklch(1 0 0 / 4%)",
                        border: `1px solid ${settings.theme === t.value ? t.accent.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
                      }}
                    >
                      <div
                        className="w-6 h-6 rounded-lg shrink-0"
                        style={{ background: t.accent, boxShadow: `0 0 8px ${t.accent.replace(")", " / 40%)")}` }}
                      />
                      <span className="text-xs font-medium text-left" style={{ color: settings.theme === t.value ? t.accent : "var(--foreground)" }}>
                        {t.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Palette className="size-4" style={{ color: settings.accentColor }} />
                  Custom Accent Color
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => updateSettings({ accentColor: c.color })}
                      className="flex flex-col items-center gap-1"
                    >
                      <div
                        className="w-full aspect-square rounded-xl flex items-center justify-center transition-transform hover:scale-105"
                        style={{
                          background: c.color.replace(")", " / 20%)"),
                          border: `2px solid ${settings.accentColor === c.color ? c.color : c.color.replace(")", " / 30%)")}`,
                          boxShadow: settings.accentColor === c.color ? `0 0 12px ${c.color.replace(")", " / 40%)")}` : "none",
                        }}
                      >
                        {settings.accentColor === c.color && <Check className="size-4" style={{ color: c.color }} />}
                      </div>
                      <span className="text-[9px] text-muted-foreground truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Monitor className="size-4" style={{ color: settings.accentColor }} />
                  Cursor Style
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {CURSOR_STYLES.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => updateSettings({ cursorStyle: c.value as any })}
                      className="flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all"
                      style={{
                        background: settings.cursorStyle === c.value ? settings.accentColor.replace(")", " / 15%)") : "oklch(1 0 0 / 4%)",
                        border: `1px solid ${settings.cursorStyle === c.value ? settings.accentColor.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
                      }}
                    >
                      <span className="text-lg">{c.icon}</span>
                      <span className="text-[9px] font-medium" style={{ color: settings.cursorStyle === c.value ? settings.accentColor : "var(--muted-foreground)" }}>
                        {c.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cursor Size */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Monitor className="size-4" style={{ color: settings.accentColor }} />
                  Cursor Size
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  {CURSOR_SIZES.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => updateSettings({ cursorSize: c.value as any })}
                      className="py-2 rounded-lg text-sm font-medium capitalize transition-all"
                      style={{
                        background: settings.cursorSize === c.value ? settings.accentColor.replace(")", " / 15%)") : "oklch(1 0 0 / 5%)",
                        border: `1px solid ${settings.cursorSize === c.value ? settings.accentColor.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
                        color: settings.cursorSize === c.value ? settings.accentColor : "var(--muted-foreground)",
                      }}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trail Intensity */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Sparkles className="size-4" style={{ color: settings.accentColor }} />
                    Trail Intensity
                  </Label>
                  <span className="text-sm font-bold tabular-nums" style={{ color: settings.accentColor, fontFamily: "Orbitron, sans-serif" }}>
                    {settings.cursorTrailIntensity}%
                  </span>
                </div>
                <Slider
                  value={[settings.cursorTrailIntensity]}
                  onValueChange={([v]) => updateSettings({ cursorTrailIntensity: v })}
                  min={0}
                  max={100}
                  step={5}
                  className="w-full"
                />
              </div>

              <ToggleRow
                icon={Sparkles}
                label="Animations"
                desc="Page transitions and hover effects"
                enabled={settings.animationsEnabled}
                onChange={(v) => updateSettings({ animationsEnabled: v })}
                accentColor={settings.accentColor}
              />
              <ToggleRow
                icon={Sparkles}
                label="Background Particles"
                desc="Animated stars in dark mode"
                enabled={settings.particlesEnabled}
                onChange={(v) => updateSettings({ particlesEnabled: v })}
                accentColor={settings.accentColor}
              />
              <ToggleRow
                icon={Sparkles}
                label="Custom Cursor"
                desc="Glowing cursor trail effect"
                enabled={settings.cursorEffectsEnabled}
                onChange={(v) => updateSettings({ cursorEffectsEnabled: v })}
                accentColor={settings.accentColor}
              />
            </>
          )}

          {/* ── Advanced ── */}
          {activeTab === "advanced" && (
            <>
              <div
                className="p-4 rounded-xl space-y-3"
                style={{ background: "oklch(1 0 0 / 4%)", border: "1px solid var(--glass-border-color)" }}
              >
                <p className="text-sm font-semibold text-foreground">Stored Data</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div className="p-2 rounded-lg" style={{ background: "oklch(1 0 0 / 5%)" }}>
                    <p className="font-semibold text-foreground mb-0.5">Settings</p>
                    <p>Saved locally</p>
                  </div>
                  <div className="p-2 rounded-lg" style={{ background: "oklch(1 0 0 / 5%)" }}>
                    <p className="font-semibold text-foreground mb-0.5">Theme</p>
                    <p>Saved locally</p>
                  </div>
                  <div className="p-2 rounded-lg" style={{ background: "oklch(1 0 0 / 5%)" }}>
                    <p className="font-semibold text-foreground mb-0.5">Scores</p>
                    <p>Saved to cloud</p>
                  </div>
                  <div className="p-2 rounded-lg" style={{ background: "oklch(1 0 0 / 5%)" }}>
                    <p className="font-semibold text-foreground mb-0.5">Launch Banner</p>
                    <p>Clears on reset</p>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                onClick={() => {
                  localStorage.removeItem("gameverse_launch_seen")
                  localStorage.removeItem("gameverse_settings")
                  window.location.reload()
                }}
              >
                Clear All Local Data
              </Button>
            </>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-3 border-t flex justify-between items-center"
          style={{ borderColor: "var(--glass-border-color)", background: "oklch(1 0 0 / 2%)" }}
        >
          <Button variant="outline" size="sm" onClick={resetSettings} className="gap-1.5">
            <RotateCcw className="size-3.5" />
            Reset
          </Button>
          <Button
            size="sm"
            onClick={onClose}
            className="gap-1.5"
            style={{ background: settings.accentColor }}
          >
            <Check className="size-3.5" />
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}
