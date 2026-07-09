import { useState, useEffect } from "react"
import { User, Zap, Trophy, Flame, Star, Edit3, Check, X } from "lucide-react"
import { useAuth, xpProgressInLevel } from "@/lib/auth"
import { useSiteSettings } from "@/components/site-settings"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type PlatformPage = "dashboard" | "games" | "leaderboard" | "achievements" | "profile"

interface ProfilePageProps {
  onNavigate: (page: PlatformPage) => void
}

const AVATAR_COLORS = [
  "oklch(0.52 0.28 295)",
  "oklch(0.58 0.22 258)",
  "oklch(0.69 0.15 210)",
  "oklch(0.65 0.25 320)",
  "oklch(0.78 0.18 65)",
  "oklch(0.72 0.18 155)",
  "oklch(0.72 0.19 50)",
  "oklch(0.62 0.22 25)",
]

interface XPEvent {
  id: string
  amount: number
  source: string
  description: string
  created_at: string
}

export function ProfilePage({ onNavigate: _ }: ProfilePageProps) {
  const { user, profile, refreshProfile, signOut } = useAuth()
  const { settings } = useSiteSettings()
  const [editing, setEditing] = useState(false)
  const [username, setUsername] = useState(profile?.username ?? "")
  const [bio, setBio] = useState(profile?.bio ?? "")
  const [avatarColor, setAvatarColor] = useState(profile?.avatar_color ?? AVATAR_COLORS[0])
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [xpHistory, setXPHistory] = useState<XPEvent[]>([])
  const [rank, setRank] = useState<number | null>(null)
  const accentColor = settings.accentColor

  useEffect(() => {
    if (profile) {
      setUsername(profile.username)
      setBio(profile.bio)
      setAvatarColor(profile.avatar_color)
    }
  }, [profile])

  useEffect(() => {
    if (!user) return
    supabase
      .from("xp_events")
      .select("id, amount, source, description, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10)
      .then(({ data }) => { if (data) setXPHistory(data) })

    supabase
      .from("user_profiles")
      .select("id, total_xp")
      .order("total_xp", { ascending: false })
      .then(({ data }) => {
        if (data && profile) {
          const idx = data.findIndex(p => p.id === user.id)
          setRank(idx >= 0 ? idx + 1 : null)
        }
      })
  }, [user, profile])

  const handleSave = async () => {
    if (!user || !profile) return
    setSaving(true)
    setSaveError(null)
    const { error } = await supabase
      .from("user_profiles")
      .update({
        username: username.trim(),
        bio: bio.trim(),
        avatar_color: avatarColor,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)
    if (error) {
      setSaveError(error.message.includes("unique") ? "Username already taken" : error.message)
    } else {
      await refreshProfile()
      setEditing(false)
    }
    setSaving(false)
  }

  const handleCancel = () => {
    setUsername(profile?.username ?? "")
    setBio(profile?.bio ?? "")
    setAvatarColor(profile?.avatar_color ?? AVATAR_COLORS[0])
    setEditing(false)
    setSaveError(null)
  }

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
        <div
          className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: `${accentColor.replace(")", " / 30%)")}`, borderTopColor: "transparent" }}
        />
        <p className="text-sm text-muted-foreground">Setting up your profile…</p>
        <p className="text-xs text-muted-foreground max-w-xs">
          If this doesn't finish in a few seconds, try refreshing the page.
        </p>
      </div>
    )
  }

  const { current, needed, level } = xpProgressInLevel(profile.total_xp)
  const pct = Math.min(100, (current / needed) * 100)
  const initials = profile.username.slice(0, 2).toUpperCase()

  const SOURCE_ICONS: Record<string, string> = {
    daily: "📅",
    game: "🎮",
    achievement: "🏆",
    streak: "🔥",
    bonus: "⭐",
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="lg:col-span-1 space-y-4">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid oklch(1 0 0 / 8%)" }}
          >
            {/* Banner */}
            <div
              className="h-24 relative"
              style={{ background: `linear-gradient(135deg, ${avatarColor.replace(")", " / 40%)")}, oklch(0.3 0.1 265))` }}
            />

            {/* Avatar + info */}
            <div className="px-5 pb-5 relative">
              <div className="flex items-end justify-between -mt-8 mb-4">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black text-white"
                  style={{ background: `linear-gradient(135deg, ${avatarColor}, oklch(0.3 0.2 265))`, border: "3px solid var(--background)", boxShadow: `0 0 20px ${avatarColor.replace(")", " / 30%)")}` }}
                >
                  {editing ? <User className="size-7" /> : initials}
                </div>
                {!editing ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:opacity-80"
                    style={{ background: `${accentColor.replace(")", " / 12%)")}`, color: accentColor, border: `1px solid ${accentColor.replace(")", " / 25%)")}` }}
                  >
                    <Edit3 className="size-3" />
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={handleCancel} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                      <X className="size-4" />
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="p-1.5 rounded-lg transition-colors"
                      style={{ background: accentColor, color: "white" }}
                    >
                      <Check className="size-4" />
                    </button>
                  </div>
                )}
              </div>

              {editing ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Username</label>
                    <Input
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      className="h-9 text-sm bg-transparent"
                      style={{ border: "1px solid oklch(1 0 0 / 15%)" }}
                      maxLength={20}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Bio</label>
                    <Input
                      value={bio}
                      onChange={e => setBio(e.target.value)}
                      className="h-9 text-sm bg-transparent"
                      style={{ border: "1px solid oklch(1 0 0 / 15%)" }}
                      placeholder="Tell your story…"
                      maxLength={80}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-2 block">Avatar Color</label>
                    <div className="grid grid-cols-4 gap-2">
                      {AVATAR_COLORS.map(c => (
                        <button
                          key={c}
                          onClick={() => setAvatarColor(c)}
                          className="w-full aspect-square rounded-lg transition-all"
                          style={{
                            background: c,
                            outline: avatarColor === c ? `2px solid white` : "none",
                            outlineOffset: "2px",
                            transform: avatarColor === c ? "scale(1.1)" : "scale(1)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  {saveError && (
                    <p className="text-xs" style={{ color: "oklch(0.62 0.22 25)" }}>{saveError}</p>
                  )}
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-black text-foreground">{profile.username}</h2>
                  <p className="text-xs mb-2" style={{ color: accentColor }}>{profile.title}</p>
                  {profile.bio && <p className="text-sm text-muted-foreground">{profile.bio}</p>}
                </>
              )}

              {/* XP bar */}
              {!editing && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1.5 text-xs">
                    <span className="text-muted-foreground">Level {level}</span>
                    <span style={{ color: accentColor }}>{current} / {needed} XP</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "oklch(1 0 0 / 8%)" }}>
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${accentColor}, oklch(0.69 0.15 210))`, boxShadow: `0 0 6px ${accentColor.replace(")", " / 50%)")}` }} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-2xl p-4 space-y-3" style={{ border: "1px solid oklch(1 0 0 / 8%)" }}>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Statistics</h3>
            {[
              { icon: Zap, label: "Total XP", value: profile.total_xp.toLocaleString(), color: accentColor },
              { icon: Trophy, label: "Global Rank", value: rank ? `#${rank}` : "—", color: "oklch(0.78 0.18 65)" },
              { icon: Flame, label: "Login Streak", value: `${profile.streak} days`, color: "oklch(0.72 0.19 50)" },
              { icon: Star, label: "Coins", value: `${profile.coins}`, color: "oklch(0.78 0.18 65)" },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <s.icon className="size-4" style={{ color: s.color }} />
                  <span className="text-sm text-muted-foreground">{s.label}</span>
                </div>
                <span className="text-sm font-bold text-foreground">{s.value}</span>
              </div>
            ))}
            <p className="text-xs text-muted-foreground pt-1">
              Member since {new Date(profile.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </p>
          </div>

          <Button
            onClick={signOut}
            variant="outline"
            className="w-full text-sm font-medium"
            style={{ borderColor: "oklch(0.62 0.22 25 / 30%)", color: "oklch(0.62 0.22 25)" }}
          >
            Sign Out
          </Button>
        </div>

        {/* Right: XP history */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <Zap className="size-4" style={{ color: accentColor }} />
              Recent XP Activity
            </h3>
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid oklch(1 0 0 / 8%)" }}>
              {xpHistory.length === 0 ? (
                <div className="py-12 text-center text-muted-foreground">
                  <Zap className="size-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No XP earned yet. Play games and log in daily!</p>
                </div>
              ) : (
                xpHistory.map((e, i) => (
                  <div
                    key={e.id}
                    className="flex items-center gap-3 px-4 py-3"
                    style={{ borderBottom: i < xpHistory.length - 1 ? "1px solid oklch(1 0 0 / 6%)" : "none" }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0"
                      style={{ background: "oklch(1 0 0 / 6%)" }}>
                      {SOURCE_ICONS[e.source] ?? "⭐"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{e.description || e.source}</p>
                      <p className="text-xs text-muted-foreground">{new Date(e.created_at).toLocaleDateString()}</p>
                    </div>
                    <span
                      className="text-sm font-black shrink-0"
                      style={{ color: e.amount >= 0 ? accentColor : "oklch(0.62 0.22 25)", fontFamily: "Orbitron, sans-serif" }}
                    >
                      {e.amount >= 0 ? "+" : ""}{e.amount} XP
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Account info */}
          <div>
            <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
              <User className="size-4" style={{ color: accentColor }} />
              Account
            </h3>
            <div className="rounded-2xl p-4 space-y-3" style={{ border: "1px solid oklch(1 0 0 / 8%)" }}>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Email</span>
                <span className="text-sm text-foreground font-medium">{user?.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">User ID</span>
                <span className="text-xs font-mono text-muted-foreground truncate max-w-32">{user?.id?.slice(0, 12)}…</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Coins</span>
                <span className="text-sm font-bold" style={{ color: "oklch(0.78 0.18 65)" }}>
                  ⭐ {profile.coins} coins
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
