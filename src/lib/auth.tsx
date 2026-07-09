import { createContext, useContext, useEffect, useState, useCallback } from "react"
import type { Session, User } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabase"

// ─── Types ──────────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string
  username: string
  display_name: string | null
  avatar_color: string
  bio: string
  level: number
  xp: number
  total_xp: number
  streak: number
  last_login_date: string | null
  title: string
  coins: number
  created_at: string
  updated_at: string
}

interface AuthContextValue {
  user: User | null
  session: Session | null
  profile: UserProfile | null
  loading: boolean
  signUp: (email: string, password: string) => Promise<{ error: string | null }>
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  awardXP: (amount: number, source: string, description: string, gameId?: string) => Promise<void>
}

// ─── XP helpers ─────────────────────────────────────────────────────────────

export function xpForLevel(level: number) {
  return level * level * 100
}

export function levelFromTotalXP(totalXP: number) {
  return Math.max(1, Math.floor(Math.sqrt(totalXP / 100)) + 1)
}

export function xpProgressInLevel(totalXP: number) {
  const level = levelFromTotalXP(totalXP)
  const xpStart = xpForLevel(level - 1)
  const xpEnd = xpForLevel(level)
  return { current: totalXP - xpStart, needed: xpEnd - xpStart, level }
}

export const TITLES: Record<number, string> = {
  1: "Newcomer",
  5: "Apprentice",
  10: "Gamer",
  15: "Veteran",
  20: "Elite",
  30: "Champion",
  40: "Legend",
  50: "Mythic",
}

export function titleForLevel(level: number) {
  const tiers = Object.keys(TITLES).map(Number).sort((a, b) => b - a)
  for (const tier of tiers) {
    if (level >= tier) return TITLES[tier]
  }
  return "Newcomer"
}

// ─── Context ─────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue>({
  user: null, session: null, profile: null, loading: true,
  signUp: async () => ({ error: null }),
  signIn: async () => ({ error: null }),
  signOut: async () => {},
  refreshProfile: async () => {},
  awardXP: async () => {},
})

export function useAuth() {
  return useContext(AuthContext)
}

// ─── Provider ────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = useCallback(async (userId: string) => {
    const { data } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle()

    if (data) {
      setProfile(data as UserProfile)
      return
    }

    // No profile row exists yet (e.g. account predates the auto-create
    // trigger, or the trigger failed). Create one now so the profile
    // section is never permanently blank.
    const { data: userData } = await supabase.auth.getUser()
    const email = userData.user?.email ?? ""
    const emailPrefix = email.split("@")[0]?.replace(/[^a-zA-Z0-9_]/g, "") || `player${userId.slice(0, 6)}`
    const avatarColors = [
      "oklch(0.52 0.28 295)", "oklch(0.58 0.22 258)", "oklch(0.69 0.15 210)",
      "oklch(0.65 0.25 320)", "oklch(0.78 0.18 65)", "oklch(0.72 0.18 155)",
    ]
    const randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)]

    const { data: created, error: createError } = await supabase
      .from("user_profiles")
      .insert({
        id: userId,
        username: emailPrefix,
        display_name: emailPrefix,
        avatar_color: randomColor,
        bio: "",
        level: 1,
        xp: 0,
        total_xp: 0,
        streak: 0,
        title: "Newcomer",
        coins: 100,
      })
      .select("*")
      .maybeSingle()

    if (created) {
      setProfile(created as UserProfile)
    } else if (createError) {
      // Likely a race with the DB trigger, or username collision — retry the
      // fetch once rather than leaving the profile stuck as null.
      const { data: retryData } = await supabase
        .from("user_profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle()
      if (retryData) setProfile(retryData as UserProfile)
    }
  }, [])

  const recordDailyLogin = useCallback(async (userId: string) => {
    const today = new Date().toISOString().split("T")[0]
    const { error } = await supabase
      .from("daily_logins")
      .insert({ user_id: userId, login_date: today, xp_awarded: 50 })

    if (!error) {
      // XP for daily login
      await supabase.from("xp_events").insert({
        user_id: userId,
        amount: 50,
        source: "daily",
        description: "Daily login reward",
      })
      // Update profile total_xp and streak
      const { data: prof } = await supabase
        .from("user_profiles")
        .select("total_xp, streak, last_login_date")
        .eq("id", userId)
        .maybeSingle()
      if (prof) {
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yStr = yesterday.toISOString().split("T")[0]
        const newStreak = prof.last_login_date === yStr ? (prof.streak || 0) + 1 : 1
        const newTotalXP = (prof.total_xp || 0) + 50
        const newLevel = levelFromTotalXP(newTotalXP)
        await supabase
          .from("user_profiles")
          .update({
            total_xp: newTotalXP,
            xp: xpProgressInLevel(newTotalXP).current,
            level: newLevel,
            title: titleForLevel(newLevel),
            streak: newStreak,
            last_login_date: today,
            updated_at: new Date().toISOString(),
          })
          .eq("id", userId)
      }
    }
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfile(session.user.id).finally(() => setLoading(false))
      } else {
        setLoading(false)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (session?.user) {
        ;(async () => {
          await fetchProfile(session.user.id)
          if (event === "SIGNED_IN") {
            await recordDailyLogin(session.user.id)
            await fetchProfile(session.user.id)
          }
          setLoading(false)
        })()
      } else {
        setProfile(null)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [fetchProfile, recordDailyLogin])

  const signUp = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      // Ensure we always return a string error message
      const errMsg = error.message || error.toString() || "An error occurred during sign up"
      return { error: errMsg }
    }
    return { error: null }
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      const errMsg = error.message || error.toString() || "Invalid email or password"
      return { error: errMsg }
    }
    return { error: null }
  }, [])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
  }, [])

  const refreshProfile = useCallback(async () => {
    if (user) await fetchProfile(user.id)
  }, [user, fetchProfile])

  const awardXP = useCallback(async (
    amount: number,
    source: string,
    description: string,
    gameId?: string,
  ) => {
    if (!user || !profile) return
    await supabase.from("xp_events").insert({
      user_id: user.id,
      amount,
      source,
      description,
      game_id: gameId,
    })
    const newTotalXP = profile.total_xp + amount
    const newLevel = levelFromTotalXP(newTotalXP)
    await supabase
      .from("user_profiles")
      .update({
        total_xp: newTotalXP,
        xp: xpProgressInLevel(newTotalXP).current,
        level: newLevel,
        title: titleForLevel(newLevel),
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)
    await refreshProfile()
  }, [user, profile, refreshProfile])

  return (
    <AuthContext.Provider value={{ user, session, profile, loading, signUp, signIn, signOut, refreshProfile, awardXP }}>
      {children}
    </AuthContext.Provider>
  )
}
