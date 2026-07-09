import { useState, useEffect } from "react"
import {
  Trophy,
  Star,
  Zap,
  Users,
  Crown,
  Medal,
  Award,
  Target,
  Flame,
  Shield,
  Gamepad2,
  Lock,
  Sparkles,
} from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/lib/auth"

interface Achievement {
  id: string
  name: string
  slug: string
  description: string
  icon_url: string | null
  color: string
  requirement_type: string
  requirement_value: number
  is_active: boolean
  sort_order: number
  created_at: string
}

const ICON_MAP: Record<string, typeof Trophy> = {
  Trophy,
  Star,
  Zap,
  Crown,
  Medal,
  Award,
  Target,
  Flame,
  Shield,
  Gamepad2,
  Users,
  Sparkles,
}

function AchievementCard({
  achievement,
  unlocked,
  unlockDate,
  isPreview = false,
}: {
  achievement: Achievement
  unlocked: boolean
  unlockDate?: string
  isPreview?: boolean
}) {
  const Icon = ICON_MAP[achievement.requirement_type] || Trophy

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div
      className="relative rounded-xl p-4 transition-all card-zoom"
      style={{
        background: unlocked
          ? achievement.color.replace(")", " / 12%)")
          : "var(--glass-surface)",
        border: `1px solid ${unlocked ? achievement.color.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
        opacity: unlocked ? 1 : 0.6,
      }}
    >
      {/* Lock overlay for locked achievements */}
      {!unlocked && !isPreview && (
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/50 backdrop-blur-sm">
          <Lock className="size-6 text-muted-foreground/50" />
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
          style={{
            background: unlocked
              ? `linear-gradient(135deg, ${achievement.color}, ${achievement.color.replace(")", " / 70%)")})`
              : "oklch(1 0 0 / 5%)",
            boxShadow: unlocked ? `0 0 20px ${achievement.color.replace(")", " / 40%)")}` : "none",
          }}
        >
          {unlocked ? (
            <Icon className="size-6 text-white" />
          ) : (
            <Icon className="size-6 text-muted-foreground/50" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className="text-sm font-bold mb-1 transition-colors"
            style={{ color: unlocked ? achievement.color : "var(--muted-foreground)" }}
          >
            {achievement.name}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
            {achievement.description}
          </p>

          {/* Unlock date or progress */}
          <div className="flex items-center gap-2">
            {unlocked && unlockDate ? (
              <div
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                style={{
                  background: achievement.color.replace(")", " / 20%)"),
                  border: `1px solid ${achievement.color.replace(")", " / 30%)")}`,
                  color: achievement.color,
                }}
              >
                <Sparkles className="size-2.5" />
                Unlocked {formatDate(unlockDate)}
              </div>
            ) : (
              <span className="text-[10px] text-muted-foreground/60">
                {isPreview ? "Available soon" : "Not unlocked yet"}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function FounderWallSection() {
  const { user } = useAuth()
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [userAchievements, setUserAchievements] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      // Fetch all achievements
      const { data: achievementsData } = await supabase
        .from("beta_achievements")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })

      if (achievementsData) {
        setAchievements(achievementsData as Achievement[])
      }

      // Fetch user's unlocked achievements if logged in
      if (user) {
        const { data: userAchievementsData } = await supabase
          .from("user_achievements")
          .select("achievement_id, unlocked_at")
          .eq("user_id", user.id)

        if (userAchievementsData) {
          setUserAchievements(userAchievementsData.map((ua: { achievement_id: string }) => ua.achievement_id))
        }
      }

      setLoading(false)
    }
    fetchData()
  }, [user])

  if (loading) {
    return (
      <section id="founder-wall" className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-28 rounded-xl animate-pulse"
                style={{ background: "var(--glass-surface)" }}
              />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="founder-wall" className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10" data-reveal="up">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
            style={{
              background: "oklch(0.78 0.18 65 / 15%)",
              border: "1px solid oklch(0.78 0.18 65 / 30%)",
            }}
          >
            <Crown className="size-6 text-neon-gold" />
          </div>
          <h2
            className="section-title gradient-text-gold mb-3"
          >
            Founder Wall
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Collect exclusive achievements during the public beta. Founders keep their badges forever when GameVerse launches!
          </p>
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-8 mb-10" data-reveal="fade">
          <div className="text-center">
            <p
              className="text-2xl font-black text-neon-gold"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              {userAchievements.length}/{achievements.length}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Unlocked</p>
          </div>
          <div
            className="w-px h-10"
            style={{ background: "var(--glass-border-color)" }}
          />
          <div className="text-center">
            <p
              className="text-2xl font-black text-neon-purple"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              {achievements.filter(a => userAchievements.includes(a.id)).length}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Founder Badges</p>
          </div>
        </div>

        {/* Achievements grid */}
        {achievements.length === 0 ? (
          <div
            className="text-center p-8 rounded-xl"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <Trophy className="size-10 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              Achievements will be available during the public beta. Check back soon!
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
            data-reveal-stagger
          >
            {achievements.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                unlocked={userAchievements.includes(achievement.id)}
              />
            ))}
          </div>
        )}

        {/* Call to action */}
        {!user && (
          <div
            className="mt-8 p-6 rounded-xl text-center"
            style={{
              background: "oklch(0.52 0.28 295 / 8%)",
              border: "1px solid oklch(0.52 0.28 295 / 20%)",
            }}
          >
            <Users className="size-6 mx-auto mb-3 text-neon-purple" />
            <p className="text-sm text-muted-foreground mb-3">
              Sign in to track your progress and unlock exclusive founder achievements!
            </p>
            <p className="text-xs text-muted-foreground/60">
              All beta testers receive a special "Early Adopter" badge on launch.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

// Widget for showing in sidebars
export function FounderWallWidget() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    async function fetchCount() {
      const { count: total } = await supabase
        .from("beta_achievements")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true)
      setCount(total || 0)
    }
    fetchCount()
  }, [])

  return (
    <div className="flex items-center gap-2">
      <Trophy className="size-4 text-neon-gold" />
      <span className="text-xs font-semibold text-muted-foreground">
        {count} Founder Badges
      </span>
    </div>
  )
}
