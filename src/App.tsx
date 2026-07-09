import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { StarCanvas } from "@/components/star-canvas"
import { CustomCursor } from "@/components/custom-cursor"
import { LaunchBanner } from "@/components/launch-banner"
import { HeroSection } from "@/components/hero"
import { WhyGameVerseSection } from "@/components/why-gameverse"
import { FeaturesSection } from "@/components/features"
import { GamesShowcaseSection } from "@/components/games-showcase"
import { CommunitiesSection } from "@/components/communities-section"
import { AISection } from "@/components/ai-section"
import { ProgressSection } from "@/components/progress-section"
import { ProductPreviewSection } from "@/components/product-preview"
import { RoadmapSection } from "@/components/roadmap"
import { AchievementsSection } from "@/components/achievements-section"
import { LeaderboardSection } from "@/components/leaderboard-section"
import { UserProfileSection } from "@/components/user-profile-section"
import { AIGameGenerator } from "@/components/ai-game-generator"
import { FoundingMembersSection } from "@/components/founding-members"
import { TrustSection } from "@/components/trust-section"
import { DiscordSection } from "@/components/discord-section"
import { NewsletterSection } from "@/components/newsletter"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { useTheme } from "@/components/theme-provider"
import { useSiteSettings } from "@/components/site-settings"
import { useAuth } from "@/lib/auth"
import { AuthPage } from "@/components/auth/auth-page"
import { BetaAnnouncementSection } from "@/components/beta-announcement"
import { PlatformComingSoonModal } from "@/components/platform-coming-soon"
import { BetaStatisticsSection } from "@/components/beta-statistics"
import { FeedbackSection } from "@/components/feedback-section"
import { PlatformStatusSection } from "@/components/platform-status"
import { LoadingScreen } from "@/components/loading-screen"
import { KeyboardShortcutsModal, useKeyboardShortcuts } from "@/components/keyboard-shortcuts"
import { DevBlogSection } from "@/components/dev-blog"
import { FounderWallSection } from "@/components/founder-wall"
import { GameRequestsSection } from "@/components/game-requests"
import { SkipLink, AccessibilityProvider } from "@/components/skip-links"

function Background() {
  const { theme } = useTheme()
  const { settings } = useSiteSettings()
  const [isDark, setIsDark] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [theme])

  if (!mounted) return null
  if (!settings.particlesEnabled) {
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 80% 50% at 30% 20%, oklch(0.52 0.28 295 / 6%), transparent)"
            : "radial-gradient(ellipse 80% 50% at 20% 20%, oklch(0.52 0.28 295 / 8%), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, oklch(0.58 0.22 258 / 6%), transparent)",
        }}
      />
    )
  }
  return <StarCanvas lightMode={!isDark} />
}

function Divider() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.52 0.28 295 / 20%), oklch(0.58 0.22 258 / 15%), transparent)",
        }}
      />
    </div>
  )
}

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    )

    const revealEls = document.querySelectorAll("[data-reveal], [data-reveal-stagger]")
    revealEls.forEach((el) => observer.observe(el))

    const sectionHeadings = document.querySelectorAll("section .text-center")
    sectionHeadings.forEach((el) => {
      if (!el.hasAttribute("data-reveal")) {
        el.setAttribute("data-reveal", "up")
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  })
}

function LandingPage() {
  const [showAuth, setShowAuth] = useState(false)
  const [showBetaModal, setShowBetaModal] = useState(false)
  const { user } = useAuth()
  const { showShortcuts, setShowShortcuts } = useKeyboardShortcuts()
  useScrollReveal()

  // Close auth overlay when user signs in successfully
  useEffect(() => {
    if (user && showAuth) setShowAuth(false)
  }, [user, showAuth])

  return (
    <AccessibilityProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        <SkipLink />
        <CustomCursor />
        <Background />
        <LaunchBanner />
        <Navbar onAuthClick={() => setShowAuth(true)} onOpenBetaModal={() => setShowBetaModal(true)} />

        <main id="main-content" className="relative z-10">
        <HeroSection />
        <Divider />

        {/* Beta Announcement Section - First */}
        <BetaAnnouncementSection onOpenBetaModal={() => setShowBetaModal(true)} />
        <Divider />

        {/* Platform Status */}
        <section id="status" className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
                style={{
                  background: "oklch(0.72 0.18 155 / 15%)",
                  border: "1px solid oklch(0.72 0.18 155 / 30%)",
                  color: "oklch(0.72 0.18 155)",
                }}
              >
                Platform Status
              </div>
              <h2
                className="text-xl font-bold text-foreground mb-2"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                Live Service Status
              </h2>
              <p className="text-sm text-muted-foreground">
                Real-time status of GameVerse services
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <PlatformStatusSection />
            </div>
          </div>
        </section>
        <Divider />

        {/* Beta Statistics */}
        <BetaStatisticsSection />
        <Divider />

        {/* Founder Wall */}
        <FounderWallSection />
        <Divider />

        <WhyGameVerseSection />
        <Divider />
        <FeaturesSection />
        <Divider />
        <GamesShowcaseSection />
        <Divider />
        <CommunitiesSection />
        <Divider />
        <AISection />
        <Divider />
        <ProgressSection />
        <Divider />
        <ProductPreviewSection />
        <Divider />
        <AchievementsSection />
        <Divider />
        <LeaderboardSection />
        <Divider />
        <UserProfileSection />
        <Divider />
        <AIGameGenerator />
        <Divider />
        <RoadmapSection />
        <Divider />

        {/* Feedback Section */}
        <FeedbackSection />
        <Divider />

        {/* Developer Blog */}
        <DevBlogSection />
        <Divider />

        {/* Game Requests */}
        <GameRequestsSection />
        <Divider />

        <TrustSection />
        <Divider />
        <FoundingMembersSection />
        <Divider />
        <DiscordSection />
        <Divider />
        <NewsletterSection />
        <Divider />
        <FaqSection />
        <Footer />
        </main>

      {/* Auth overlay */}
      {showAuth && (
        <div className="fixed inset-0 z-[200]">
          <AuthPage onClose={() => setShowAuth(false)} />
        </div>
      )}

      {/* Keyboard shortcuts modal */}
      {showShortcuts && (
        <KeyboardShortcutsModal onClose={() => setShowShortcuts(false)} />
      )}

      {/* Beta info modal */}
      {showBetaModal && (
        <PlatformComingSoonModal onClose={() => setShowBetaModal(false)} />
      )}
      </div>
    </AccessibilityProvider>
  )
}

export default function App() {
  const { loading } = useAuth()

  useEffect(() => {
    // Prevent right-click context menu
    const preventContext = (e: MouseEvent) => {
      if (
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault()
      }
    }
    document.addEventListener("contextmenu", preventContext)

    // Prevent keyboard shortcuts for copy/cut/save
    const preventShortcuts = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ["c", "x", "s", "p", "u"].includes(e.key.toLowerCase())) {
        if (!(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
          e.preventDefault()
        }
      }
      if (e.key === "F12" || (e.ctrlKey && e.shiftKey && ["i", "j", "c"].includes(e.key.toLowerCase()))) {
        e.preventDefault()
      }
    }
    document.addEventListener("keydown", preventShortcuts)

    const preventSelect = (e: Event) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      e.preventDefault()
    }
    document.addEventListener("selectstart", preventSelect)

    return () => {
      document.removeEventListener("contextmenu", preventContext)
      document.removeEventListener("keydown", preventShortcuts)
      document.removeEventListener("selectstart", preventSelect)
    }
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return <LandingPage />
}
