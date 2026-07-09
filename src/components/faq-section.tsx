import { useState } from "react"
import {
  HelpCircle,
  Send,
  Check,
  Loader2,
  Gamepad2,
  Bot,
  Trophy,
  Users,
  Shield,
  Smartphone,
  Calendar,
  Zap,
  Star,
  MessageSquare,
} from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { supabase } from "@/lib/supabase"

const FAQ_CATEGORIES = [
  {
    title: "About GameVerse",
    icon: Gamepad2,
    color: "oklch(0.52 0.28 295)",
    faqs: [
      {
        question: "What is GameVerse?",
        answer: "GameVerse is a next-generation browser gaming platform where you can play 100+ games instantly, connect with other gamers, join communities, earn achievements, and get AI-powered recommendations — all without downloading anything.",
      },
      {
        question: "Is GameVerse free to use?",
        answer: "Yes. Core features — including the full game library, communities, profiles, and achievements — will always be free. Premium cosmetics may be available later for those who want to personalize their experience.",
      },
      {
        question: "What makes GameVerse different from other gaming platforms?",
        answer: "GameVerse is entirely browser-based with no downloads required. We offer AI-powered game recommendations, a unified achievement system across all games, vibrant communities, and a modern social gaming experience — all in one platform.",
      },
      {
        question: "Who is building GameVerse?",
        answer: "GameVerse is being built by a passionate team of gamers and developers who believe browser gaming should be just as immersive and social as traditional platforms.",
      },
    ],
  },
  {
    title: "Browser Games",
    icon: Gamepad2,
    color: "oklch(0.58 0.22 258)",
    faqs: [
      {
        question: "How many games will be available?",
        answer: "We're launching with 100+ curated browser games across arcade, puzzle, strategy, action, and more categories. New games will be added regularly based on community feedback.",
      },
      {
        question: "Do I need to download anything to play?",
        answer: "No downloads required. All games run directly in your browser. Just click and play instantly on any device with a modern web browser.",
      },
      {
        question: "What types of games will be available?",
        answer: "Arcade classics, puzzles, strategy games, action games, racing, sports, trivia, card games, multiplayer experiences, and much more. Our AI will help you discover games you love.",
      },
      {
        question: "Can I suggest games to be added?",
        answer: "Absolutely! During beta, you can submit game requests through our feedback system. We'll prioritize games requested by the community.",
      },
      {
        question: "Will my game progress be saved?",
        answer: "Yes, if you're signed in, your progress, scores, and achievements are automatically saved to the cloud and synced across devices.",
      },
    ],
  },
  {
    title: "AI Features",
    icon: Bot,
    color: "oklch(0.69 0.15 210)",
    faqs: [
      {
        question: "How does the AI recommendation system work?",
        answer: "Our AI analyzes your gaming preferences, play patterns, and achievements to suggest games you'll enjoy. The more you play, the better recommendations become.",
      },
      {
        question: "What can the AI assistant do?",
        answer: "The AI assistant can recommend games, generate game ideas, help write your bio, answer questions about the platform, and provide personalized tips.",
      },
      {
        question: "Can AI create custom games?",
        answer: "During beta, you can experiment with our AI Game Generator to create unique game concepts. Full game creation tools are planned for future updates.",
      },
      {
        question: "Is my data used to train the AI?",
        answer: "Your gaming data helps improve recommendations for you personally. We're committed to privacy — check our AI Transparency page for details.",
      },
    ],
  },
  {
    title: "Achievements & Progress",
    icon: Trophy,
    color: "oklch(0.78 0.18 65)",
    faqs: [
      {
        question: "How does the XP and leveling system work?",
        answer: "Earn XP by playing games, completing challenges, logging in daily, and participating in events. Level up to unlock rewards, titles, and showcase badges on your profile.",
      },
      {
        question: "What achievements can I earn?",
        answer: "Game-specific achievements, platform milestones, community participation awards, seasonal event badges, and special founder achievements during beta.",
      },
      {
        question: "Can I reset my progress?",
        answer: "You can hide achievements from your public profile, but we don't recommend resetting progress. Your gaming history is part of your identity!",
      },
      {
        question: "Will beta achievements carry over to launch?",
        answer: "Yes! All achievements earned during beta, including exclusive Founder badges, will carry over to your permanent account after launch.",
      },
    ],
  },
  {
    title: "Communities & Social",
    icon: Users,
    color: "oklch(0.65 0.25 320)",
    faqs: [
      {
        question: "What are GameVerse communities?",
        answer: "Communities are spaces where gamers with shared interests connect. Join communities for your favorite games, genres, or topics — or create your own.",
      },
      {
        question: "Can I create my own community?",
        answer: "Yes! Any verified user can create a community around any gaming topic. As a community creator, you'll have moderation tools to manage your space.",
      },
      {
        question: "How does the friend system work?",
        answer: "Add friends, see what they're playing, join their games, compare scores on leaderboards, and share achievements. Friends also get priority invites to community events.",
      },
      {
        question: "Are there multiplayer games?",
        answer: "Yes! Many games support real-time multiplayer. Play with friends or match with other players globally. Voice chat integration is planned for Phase 4.",
      },
    ],
  },
  {
    title: "Leaderboards & Competition",
    icon: Zap,
    color: "oklch(0.52 0.28 295)",
    faqs: [
      {
        question: "How do leaderboards work?",
        answer: "Compete globally or within communities. Leaderboards track high scores, speedruns, win streaks, and more. Climb the ranks for bragging rights and rewards.",
      },
      {
        question: "Are there tournaments?",
        answer: "Yes! Regular tournaments with prizes, special achievements, and community recognition will be held. Beta testers get early access to tournament features.",
      },
      {
        question: "Can I see my gaming statistics?",
        answer: "Your profile shows detailed stats: total playtime, games played, achievements earned, win rates, and more. Share your gaming journey with pride.",
      },
    ],
  },
  {
    title: "Account & Security",
    icon: Shield,
    color: "oklch(0.72 0.18 155)",
    faqs: [
      {
        question: "How do I create an account?",
        answer: "Sign up with email and password, or use Google, Discord, or GitHub for instant access. Email verification is optional during beta.",
      },
      {
        question: "Is my data secure?",
        answer: "Absolutely. We use industry-standard encryption, secure authentication, and never sell your data. Your privacy is our priority.",
      },
      {
        question: "Can I delete my account?",
        answer: "Yes, you can delete your account at any time from settings. This permanently removes your data. Beta achievements cannot be recovered after deletion.",
      },
      {
        question: "What if I forget my password?",
        answer: "Use the 'Forgot Password' option on the sign-in page. We'll send a secure reset link to your email address.",
      },
    ],
  },
  {
    title: "Launch & Beta",
    icon: Calendar,
    color: "oklch(0.65 0.25 320)",
    faqs: [
      {
        question: "When is the official launch?",
        answer: "GameVerse officially launches on January 1, 2027. The public beta opens on August 15, 2026 for early testing.",
      },
      {
        question: "What's different between beta and launch?",
        answer: "Beta is for testing core features. The official launch will have significantly redesigned UI, more polished animations, additional content, and all planned features fully implemented.",
      },
      {
        question: "Will my beta progress carry over?",
        answer: "Yes! All progress, achievements, and account data will carry over. Exclusive beta achievements will remain on your profile forever.",
      },
      {
        question: "Can I invite friends to beta?",
        answer: "During beta, share the platform with friends. The more feedback we receive, the better the launch experience will be for everyone.",
      },
    ],
  },
  {
    title: "Devices & Browsers",
    icon: Smartphone,
    color: "oklch(0.69 0.15 210)",
    faqs: [
      {
        question: "What devices can I use?",
        answer: "Any device with a modern web browser — desktop, laptop, tablet, or phone. The platform is fully responsive for optimal gaming on any screen size.",
      },
      {
        question: "Which browsers are supported?",
        answer: "Chrome, Edge, Firefox, and Safari are fully supported. We recommend Chrome for the best experience. Some features may be limited in older browsers.",
      },
      {
        question: "Will there be a mobile app?",
        answer: "A dedicated mobile app is planned for Phase 4 after launch. Until then, the web platform works great on mobile browsers.",
      },
      {
        question: "What about a desktop app?",
        answer: "Desktop applications for Windows and Mac are on our Phase 4 roadmap, bringing native performance and offline features.",
      },
    ],
  },
  {
    title: "Future Roadmap",
    icon: Star,
    color: "oklch(0.78 0.18 65)",
    faqs: [
      {
        question: "What features are coming after launch?",
        answer: "Mobile app, desktop app, voice chat, cloud saves, cross-platform play, creator tools, expanded AI features, and much more. See our roadmap for the complete plan.",
      },
      {
        question: "Will there be premium features?",
        answer: "Core gaming will always be free. Premium options might include cosmetic customization, exclusive themes, and early access to new games — never pay-to-win advantages.",
      },
      {
        question: "Can game developers submit games?",
        answer: "Yes! A Game Developer Portal is planned. Developers will be able to submit browser games, with revenue sharing opportunities for popular titles.",
      },
      {
        question: "How can I help shape the future?",
        answer: "Participate in beta, submit feedback, suggest features, report bugs, and share your ideas. Community input directly influences our development priorities.",
      },
    ],
  },
]

function AskQuestionForm({ onSuccess }: { onSuccess: () => void }) {
  const [question, setQuestion] = useState("")
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return

    setLoading(true)
    const { error } = await supabase.from("community_questions").insert({
      question: question.trim(),
      email: email.trim() || null,
    })

    setLoading(false)
    if (!error) {
      setSubmitted(true)
      onSuccess()
    }
  }

  if (submitted) {
    return (
      <div
        className="rounded-xl p-6 text-center"
        style={{
          background: "oklch(0.72 0.18 155 / 10%)",
          border: "1px solid oklch(0.72 0.18 155 / 25%)",
        }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
          style={{ background: "oklch(0.72 0.18 155)" }}
        >
          <Check className="size-6 text-white" />
        </div>
        <p className="text-sm font-medium text-foreground mb-1">Question Submitted!</p>
        <p className="text-xs text-muted-foreground">We'll review your question and may add it to our FAQ.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Your Question
        </label>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What would you like to know about GameVerse?"
          className="w-full h-24 px-4 py-3 rounded-xl text-sm resize-none bg-transparent"
          style={{
            background: "var(--glass-surface)",
            border: "1px solid var(--glass-border-color)",
          }}
          required
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Email (Optional)
        </label>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="We'll notify you if we answer your question"
          className="bg-transparent"
        />
      </div>
      <Button
        type="submit"
        disabled={loading || !question.trim()}
        className="w-full gap-2 font-semibold"
        style={{
          background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))",
        }}
      >
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        Submit Question
      </Button>
    </form>
  )
}

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [askSuccess, setAskSuccess] = useState(false)

  const CategoryIcon = FAQ_CATEGORIES[activeCategory].icon

  return (
    <section id="faq" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4"
            style={{
              background: "oklch(0.52 0.28 295 / 15%)",
              border: "1px solid oklch(0.52 0.28 295 / 30%)",
              color: "oklch(0.72 0.22 295)",
            }}
          >
            <HelpCircle className="size-4" />
            Got Questions?
          </div>
          <h2
            className="text-3xl sm:text-4xl font-black text-foreground mb-3"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to know about GameVerse, browser games, AI features, achievements, and more.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {FAQ_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon
            const isActive = activeCategory === i
            return (
              <button
                key={cat.title}
                onClick={() => setActiveCategory(i)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: isActive ? `${cat.color.replace(")", " / 15%)")}` : "var(--glass-surface)",
                  border: `1px solid ${isActive ? cat.color.replace(")", " / 40%)") : "var(--glass-border-color)"}`,
                  color: isActive ? cat.color : "var(--muted-foreground)",
                }}
              >
                <Icon className="size-3.5" />
                {cat.title}
              </button>
            )
          })}
        </div>

        {/* FAQ Accordion */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Questions */}
          <div className="lg:col-span-2">
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid var(--glass-border-color)",
              }}
            >
              {/* Category Header */}
              <div
                className="px-5 py-4 flex items-center gap-3 border-b"
                style={{
                  borderColor: "var(--glass-border-color)",
                  background: `${FAQ_CATEGORIES[activeCategory].color.replace(")", " / 8%)")}`,
                }}
              >
                <CategoryIcon
                  className="size-5"
                  style={{ color: FAQ_CATEGORIES[activeCategory].color }}
                />
                <h3 className="text-sm font-bold text-foreground">
                  {FAQ_CATEGORIES[activeCategory].title}
                </h3>
              </div>

              <Accordion type="single" collapsible className="divide-y divide-border">
                {FAQ_CATEGORIES[activeCategory].faqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="border-0 px-5"
                  >
                    <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline hover:text-neon-purple transition-colors py-4 gap-4">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Ask Your Question */}
          <div className="lg:col-span-1">
            <div
              className="rounded-2xl p-5 sticky top-24"
              style={{
                background: "var(--glass-surface)",
                border: "1px solid var(--glass-border-color)",
              }}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: "oklch(0.69 0.15 210 / 15%)",
                    border: "1px solid oklch(0.69 0.15 210 / 30%)",
                  }}
                >
                  <MessageSquare className="size-4" style={{ color: "oklch(0.69 0.15 210)" }} />
                </div>
                <h3 className="text-sm font-bold text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
                  Ask Your Question
                </h3>
              </div>

              {askSuccess ? (
                <div
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: "oklch(0.72 0.18 155 / 10%)",
                    border: "1px solid oklch(0.72 0.18 155 / 25%)",
                  }}
                >
                  <Check className="size-6 mx-auto mb-2" style={{ color: "oklch(0.72 0.18 155)" }} />
                  <p className="text-sm font-medium text-foreground">Thanks for your question!</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    We may add it to the FAQ.
                  </p>
                </div>
              ) : (
                <AskQuestionForm onSuccess={() => setAskSuccess(true)} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
