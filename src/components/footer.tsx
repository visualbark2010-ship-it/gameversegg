import { useState, useEffect } from "react"
import {
  Gamepad2,
  MessageSquare,
  Video,
  Camera,
  Code2,
  Share2,
  X,
  Clock,
  Music,
  Music2,
  Globe,
  Users,
} from "lucide-react"
import { usePageDialog } from "@/components/site-pages"
import { supabase } from "@/lib/supabase"

interface SocialLink {
  platform: string
  display_name: string
  url: string | null
  icon_name: string
  is_active: boolean
  coming_soon: boolean
}

const ICON_MAP: Record<string, typeof MessageSquare> = {
  MessageSquare,
  Share2,
  Camera,
  Video,
  Music,
  Music2,
  Globe,
  Users,
  Code2,
}

function SocialMediaModal({
  platform,
  onClose,
}: {
  platform: SocialLink
  onClose: () => void
}) {
  const Icon = ICON_MAP[platform.icon_name] || Globe

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 90%)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden"
        style={{
          background: "oklch(0.07 0.025 265)",
          border: "1px solid oklch(0.52 0.28 295 / 40%)",
          boxShadow: "0 0 60px oklch(0.52 0.28 295 / 25%)",
        }}
      >
        {/* Gradient top */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, transparent, oklch(0.52 0.28 295), transparent)" }}
        />

        <div className="relative p-6 text-center">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="size-4 text-white/50" />
          </button>

          {/* Icon */}
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
            style={{
              background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
              boxShadow: "0 0 30px oklch(0.52 0.28 295 / 40%)",
            }}
          >
            <Icon className="size-7 text-white" />
          </div>

          {/* Badge */}
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold mb-4"
            style={{
              background: "oklch(0.78 0.18 65 / 15%)",
              border: "1px solid oklch(0.78 0.18 65 / 40%)",
              color: "oklch(0.80 0.18 65)",
            }}
          >
            <Clock className="size-3" />
            Coming Soon
          </div>

          <h3
            className="text-lg font-bold text-white mb-2"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            {platform.display_name}
          </h3>

          <p className="text-white/50 text-sm leading-relaxed mb-6">
            GameVerse is preparing its official {platform.display_name} presence.
            All verified social media accounts will launch closer to the official release.
            Check back later for announcements!
          </p>

          {/* Call to action */}
          <div className="flex gap-3 justify-center">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                color: "white",
              }}
            >
              Got It
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SocialMediaSection() {
  const [socials, setSocials] = useState<SocialLink[]>([])
  const [selectedPlatform, setSelectedPlatform] = useState<SocialLink | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSocials() {
      const { data } = await supabase
        .from("social_media_links")
        .select("*")
        .order("sort_order", { ascending: true })
      if (data) setSocials(data as SocialLink[])
      setLoading(false)
    }
    fetchSocials()
  }, [])

  if (loading) return null

  const handleClick = (social: SocialLink) => {
    if (social.coming_soon || !social.url) {
      setSelectedPlatform(social)
    } else {
      window.open(social.url, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <>
      <div className="flex items-center gap-2 flex-wrap">
        {socials.map((social) => {
          const Icon = ICON_MAP[social.icon_name] || Globe
          const isActive = social.is_active && social.url

          return (
            <button
              key={social.platform}
              onClick={() => handleClick(social)}
              className="relative group"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                style={{
                  background: isActive
                    ? "oklch(0.52 0.28 295 / 10%)"
                    : "oklch(1 0 0 / 5%)",
                  border: `1px solid ${isActive ? "oklch(0.52 0.28 295 / 30%)" : "oklch(1 0 0 / 10%)"}`,
                }}
              >
                <Icon
                  className="size-4 transition-colors"
                  style={{ color: isActive ? "oklch(0.72 0.22 295)" : "oklch(1 0 0 / 35%)" }}
                />
                {social.coming_soon && (
                  <span
                    className="absolute -top-1.5 -right-1.5 text-[8px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{
                      background: "oklch(0.65 0.25 320)",
                      color: "white",
                    }}
                  >
                    Soon
                  </span>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {selectedPlatform && (
        <SocialMediaModal
          platform={selectedPlatform}
          onClose={() => setSelectedPlatform(null)}
        />
      )}
    </>
  )
}

export function Footer() {
  const { open } = usePageDialog()

  const footerCols = [
    {
      title: "Company",
      links: [
        { label: "About", action: () => open("about") },
        { label: "Blog", href: "#blog", comingSoon: true },
        { label: "Careers", href: "#", comingSoon: true },
        { label: "Press Kit", href: "#press-kit", comingSoon: true },
        { label: "Contact", action: () => open("contact") },
      ],
    },
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Games", href: "#games" },
        { label: "AI Assistant", href: "#ai" },
        { label: "Achievements", href: "#achievements" },
        { label: "Leaderboards", href: "#leaderboards" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Roadmap", href: "#roadmap" },
        { label: "Changelog", href: "#", comingSoon: true },
        { label: "Documentation", href: "#", comingSoon: true },
        { label: "API (Coming Soon)", href: "#", comingSoon: true },
        { label: "Status", action: () => open("status") },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", action: () => open("privacy") },
        { label: "Terms of Service", action: () => open("terms") },
        { label: "Cookie Policy", action: () => open("cookies") },
        { label: "Community Guidelines", action: () => open("guidelines") },
        { label: "AI Transparency", action: () => open("ai-transparency") },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "#", comingSoon: true },
        { label: "FAQ", href: "#faq" },
        { label: "Feedback", href: "#feedback" },
        { label: "Report a Bug", href: "#feedback" },
      ],
    },
  ]

  return (
    <footer className="relative border-t border-border py-16 px-4">
      {/* Background effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(ellipse, oklch(0.52 0.28 295), transparent)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top row: logo + cols */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
                  boxShadow: "0 0 16px oklch(0.52 0.28 295 / 40%)",
                }}
              >
                <Gamepad2 className="size-4 text-white" />
              </div>
              <span
                className="text-lg font-black tracking-widest gradient-text-purple"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                GAMEVERSE
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The future of browser gaming. Launching January 2027.
            </p>
            <SocialMediaSection />
          </div>

          {/* Link cols */}
          {footerCols.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h4
                className="text-xs font-bold tracking-widest uppercase text-foreground"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => {
                  if ("comingSoon" in link && link.comingSoon) {
                    return (
                      <li key={link.label}>
                        <span className="text-sm text-muted-foreground/40 flex items-center gap-1.5">
                          {link.label}
                          <span
                            className="text-[9px] px-1.5 py-0.5 rounded"
                            style={{
                              background: "var(--glass-surface)",
                              border: "1px solid var(--glass-border-color)",
                            }}
                          >
                            Soon
                          </span>
                        </span>
                      </li>
                    )
                  }

                  if ("action" in link) {
                    return (
                      <li key={link.label}>
                        <button
                          onClick={link.action}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                        >
                          {link.label}
                        </button>
                      </li>
                    )
                  }

                  if ("href" in link) {
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    )
                  }

                  return null
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-6"
          style={{ background: "linear-gradient(90deg, transparent, var(--glass-border-color), transparent)" }}
        />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground/50">
          <div className="flex items-center gap-2">
            <p>&copy; {new Date().getFullYear()} GameVerse. All rights reserved.</p>
            <span className="hidden sm:inline">·</span>
            <span className="text-muted-foreground/30">Made with love for gamers everywhere</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => open("privacy")}
              className="hover:text-muted-foreground transition-colors"
            >
              Privacy
            </button>
            <button
              onClick={() => open("terms")}
              className="hover:text-muted-foreground transition-colors"
            >
              Terms
            </button>
            <button
              onClick={() => open("cookies")}
              className="hover:text-muted-foreground transition-colors"
            >
              Cookies
            </button>
            <button
              onClick={() => open("ai-transparency")}
              className="hover:text-muted-foreground transition-colors"
            >
              AI Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
