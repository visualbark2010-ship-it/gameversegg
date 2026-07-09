import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { supabase } from "@/lib/supabase"
import { Bell, CheckCircle2, AlertCircle, User, Mail, Phone, Globe, Gamepad2, Swords, Puzzle, Car, Zap, Layers, Target } from "lucide-react"

type Status = "idle" | "loading" | "success" | "duplicate" | "error"

interface FormState {
  fullName: string
  email: string
  phone: string
  country: string
  platform: string
  gamingInterests: string[]
}

const PLATFORMS = ["PC / Browser", "Mobile", "Console", "All Platforms"]

const GAMING_INTERESTS = [
  { label: "RPG", icon: Swords, color: "oklch(0.52 0.28 295)" },
  { label: "FPS", icon: Target, color: "oklch(0.62 0.22 25)" },
  { label: "Strategy", icon: Layers, color: "oklch(0.58 0.22 258)" },
  { label: "Puzzle", icon: Puzzle, color: "oklch(0.69 0.15 210)" },
  { label: "Racing", icon: Car, color: "oklch(0.78 0.18 65)" },
  { label: "Arcade", icon: Zap, color: "oklch(0.65 0.25 320)" },
  { label: "Sports", icon: Gamepad2, color: "oklch(0.72 0.18 155)" },
  { label: "All Games", icon: Gamepad2, color: "oklch(0.62 0.03 265)" },
]

export function NewsletterSection() {
  const [form, setForm] = useState<FormState>({
    fullName: "", email: "", phone: "", country: "", platform: "", gamingInterests: []
  })
  const [status, setStatus] = useState<Status>("idle")
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.fullName.trim()) next.fullName = "Name is required."
    if (!form.email.trim()) {
      next.email = "Email is required."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address."
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    if (status !== "idle") setStatus("idle")
  }

  const toggleInterest = (interest: string) => {
    setForm((prev) => ({
      ...prev,
      gamingInterests: prev.gamingInterests.includes(interest)
        ? prev.gamingInterests.filter((i) => i !== interest)
        : [...prev.gamingInterests, interest],
    }))
    if (status !== "idle") setStatus("idle")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus("loading")

    const { error } = await supabase.from("newsletter_subscribers").insert({
      full_name: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim() || null,
      country: form.country.trim() || null,
      platform: form.platform || null,
      gaming_interests: form.gamingInterests.length > 0 ? form.gamingInterests : null,
    })

    if (!error) {
      setStatus("success")
      setForm({ fullName: "", email: "", phone: "", country: "", platform: "", gamingInterests: [] })
      return
    }
    setStatus(error.code === "23505" ? "duplicate" : "error")
  }

  return (
    <section id="newsletter" className="relative py-24 px-4">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-8 blur-3xl"
          style={{ background: "radial-gradient(ellipse, oklch(0.58 0.22 258 / 15%), transparent)" }}
        />
      </div>

      <div className="relative max-w-2xl mx-auto text-center">
        <div
          className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6"
          style={{
            background: "oklch(0.58 0.22 258 / 15%)",
            border: "1px solid oklch(0.58 0.22 258 / 30%)",
            boxShadow: "0 0 30px oklch(0.58 0.22 258 / 25%)",
          }}
        >
          <Bell className="size-7 text-neon-blue" />
        </div>

        <p className="mb-1 text-sm font-semibold tracking-[0.3em] uppercase text-neon-blue">
          Early Access
        </p>
        <h2 className="section-title mb-3 text-foreground">Stay in the Loop</h2>
        <p className="mb-10 text-muted-foreground max-w-md mx-auto">
          Be the first to know when GameVerse goes live. Founding members get exclusive badges,
          early access, and reserved usernames.
        </p>

        {status === "success" ? (
          <div
            className="flex flex-col items-center gap-4 py-12 px-8 rounded-3xl"
            style={{
              background: "oklch(0.72 0.18 155 / 8%)",
              border: "1px solid oklch(0.72 0.18 155 / 30%)",
              boxShadow: "0 0 40px oklch(0.72 0.18 155 / 12%)",
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: "oklch(0.72 0.18 155 / 20%)",
                border: "1px solid oklch(0.72 0.18 155 / 40%)",
              }}
            >
              <CheckCircle2 className="size-8" style={{ color: "oklch(0.72 0.18 155)" }} />
            </div>
            <div>
              <p className="text-foreground font-bold text-xl mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>
                You're on the list!
              </p>
              <p className="text-muted-foreground text-sm">
                We'll notify you at launch. Welcome to the founding community.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              {["Founding Member Badge", "Early Access", "Username Reserved"].map((perk) => (
                <span
                  key={perk}
                  className="text-xs px-3 py-1.5 rounded-full font-medium"
                  style={{
                    background: "oklch(0.72 0.18 155 / 15%)",
                    border: "1px solid oklch(0.72 0.18 155 / 30%)",
                    color: "oklch(0.72 0.18 155)",
                  }}
                >
                  ✓ {perk}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl p-7 sm:p-9 glass-card text-left space-y-5"
            noValidate
          >
            {/* Full Name + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="fullName" className="text-sm font-medium text-foreground flex items-center gap-2">
                  <User className="size-3.5 text-neon-purple" />
                  Full Name <span className="text-destructive ml-0.5">*</span>
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Alex Johnson"
                  value={form.fullName}
                  onChange={handleChange("fullName")}
                  aria-invalid={!!errors.fullName}
                  className="h-10 bg-transparent"
                />
                {errors.fullName && (
                  <p className="text-destructive text-xs flex items-center gap-1">
                    <AlertCircle className="size-3" />{errors.fullName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Mail className="size-3.5 text-neon-blue" />
                  Email Address <span className="text-destructive ml-0.5">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="alex@example.com"
                  value={form.email}
                  onChange={handleChange("email")}
                  aria-invalid={!!errors.email}
                  className="h-10 bg-transparent"
                />
                {errors.email && (
                  <p className="text-destructive text-xs flex items-center gap-1">
                    <AlertCircle className="size-3" />{errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Phone + Country row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Phone className="size-3.5 text-neon-cyan" />
                  Phone Number
                  <span className="text-muted-foreground text-xs font-normal">(optional)</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  className="h-10 bg-transparent"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="country" className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Globe className="size-3.5" style={{ color: "oklch(0.65 0.25 320)" }} />
                  Country
                  <span className="text-muted-foreground text-xs font-normal">(optional)</span>
                </Label>
                <Input
                  id="country"
                  type="text"
                  placeholder="United States"
                  value={form.country}
                  onChange={handleChange("country")}
                  className="h-10 bg-transparent"
                />
              </div>
            </div>

            {/* Gaming Interests */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Gamepad2 className="size-3.5" style={{ color: "oklch(0.78 0.18 65)" }} />
                Gaming Interests
                <span className="text-muted-foreground text-xs font-normal">(select all that apply)</span>
              </Label>
              <div className="flex flex-wrap gap-2">
                {GAMING_INTERESTS.map(({ label, icon: Icon, color }) => {
                  const selected = form.gamingInterests.includes(label)
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => toggleInterest(label)}
                      className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl transition-all duration-150 font-medium"
                      style={selected ? {
                        background: `${color.replace(")", " / 20%)")}`,
                        border: `1px solid ${color.replace(")", " / 50%)")}`,
                        color,
                        boxShadow: `0 0 10px ${color.replace(")", " / 15%)")}`,
                      } : {
                        background: "var(--glass-surface)",
                        border: "1px solid var(--glass-border-color)",
                        color: "oklch(0.62 0.03 265)",
                      }}
                    >
                      <Icon className="size-3" style={selected ? { color } : { color: "oklch(0.62 0.03 265)" }} />
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Platform */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Gamepad2 className="size-3.5" style={{ color: "oklch(0.52 0.28 295)" }} />
                Favorite Platform
                <span className="text-muted-foreground text-xs font-normal">(optional)</span>
              </Label>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, platform: prev.platform === p ? "" : p }))
                      if (status !== "idle") setStatus("idle")
                    }}
                    className="text-xs px-3 py-2 rounded-xl transition-all duration-150 font-medium"
                    style={form.platform === p ? {
                      background: "oklch(0.52 0.28 295 / 20%)",
                      border: "1px solid oklch(0.52 0.28 295 / 50%)",
                      color: "oklch(0.52 0.28 295)",
                    } : {
                      background: "var(--glass-surface)",
                      border: "1px solid var(--glass-border-color)",
                      color: "oklch(0.62 0.03 265)",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {status === "duplicate" && (
              <p className="text-sm flex items-center gap-2" style={{ color: "oklch(0.78 0.18 65)" }}>
                <AlertCircle className="size-4" />
                That email is already on the list — you're good!
              </p>
            )}
            {status === "error" && (
              <p className="text-destructive text-sm flex items-center gap-2">
                <AlertCircle className="size-4" />
                Something went wrong. Please try again.
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={status === "loading"}
              className="w-full h-12 font-bold text-base animate-pulse-glow-purple"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              }}
            >
              {status === "loading" ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                <>
                  <Bell className="size-4 mr-2" />
                  Notify Me at Launch
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              We respect your privacy. Your info is never shared or sold.{" "}
              <span className="text-destructive">*</span> required fields.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
