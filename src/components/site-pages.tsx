import { useState, createContext, useContext } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Send, CheckCircle2 } from "lucide-react"

// ─── Context ───────────────────────────────────────────────────────────────

type PageId = "about" | "contact" | "privacy" | "terms" | "cookies" | "guidelines" | "ai-transparency" | "status" | null

const PageContext = createContext<{
  open: (page: PageId) => void
  close: () => void
}>({ open: () => {}, close: () => {} })

export function usePageDialog() {
  return useContext(PageContext)
}

// ─── Page content components ────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <h3 className="text-base font-bold text-foreground mb-3" style={{ fontFamily: "Orbitron, sans-serif" }}>
        {title}
      </h3>
      <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
        {children}
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
        GameVerse is a next-generation browser gaming platform built for the gamers of tomorrow. We're creating a space where you can play, connect, compete, and grow — all without downloading a single thing.
      </p>

      <Section title="Our Mission">
        <p>To make gaming more accessible, social, and intelligent. We believe every gamer deserves a world-class platform that doesn't require expensive hardware, massive downloads, or a fragmented experience across dozens of apps.</p>
      </Section>

      <Section title="Our Vision">
        <p>A unified gaming universe where 100+ browser games, vibrant communities, AI-powered discovery, and competitive systems all live in one place — free and open to everyone.</p>
      </Section>

      <Section title="Why We're Building This">
        <p>Browser gaming has always been underserved. The games exist, the players exist, but the platform never did. GameVerse fills that gap — giving browser games the professional ecosystem they deserve.</p>
        <p>We're a small but passionate team building in public, sharing our progress openly, and putting gamers first at every step.</p>
      </Section>

      <Section title="Long-Term Goals">
        <ul className="list-disc list-inside space-y-1">
          <li>100+ browser games at launch, growing continuously</li>
          <li>A thriving social layer with guilds, communities, and events</li>
          <li>AI tools that make discovery, creation, and expression better</li>
          <li>Mobile and desktop apps after the web platform matures</li>
          <li>An open API for game developers to publish directly</li>
          <li>Creator tools to let anyone build and share games on GameVerse</li>
        </ul>
      </Section>

      <div
        className="rounded-xl p-5 mt-2"
        style={{
          background: "oklch(0.52 0.28 295 / 8%)",
          border: "1px solid oklch(0.52 0.28 295 / 25%)",
        }}
      >
        <p className="text-sm text-muted-foreground">
          <span className="text-foreground font-semibold">Target launch:</span> January 1, 2027 — join the waitlist to be one of our first 5,000 Founding Members.
        </p>
      </div>
    </div>
  )
}

function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <CheckCircle2 className="size-12" style={{ color: "oklch(0.72 0.18 155)" }} />
        <p className="text-foreground font-semibold text-lg">Message sent!</p>
        <p className="text-muted-foreground text-sm">We'll get back to you within 48 hours.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-2">
        <div className="flex items-center gap-2">
          <Mail className="size-4 text-neon-blue" />
          <span>hello@gameverse.gg</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Have a question, partnership inquiry, or just want to say hi? Fill in the form and we'll reply within 48 hours.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="contact-name" className="text-sm font-medium">Name</Label>
            <Input id="contact-name" placeholder="Alex Johnson" value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required className="bg-transparent h-10" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="contact-email" className="text-sm font-medium">Email</Label>
            <Input id="contact-email" type="email" placeholder="alex@example.com" value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required className="bg-transparent h-10" />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-subject" className="text-sm font-medium">Subject</Label>
          <Input id="contact-subject" placeholder="Partnership, feedback, support..." value={form.subject}
            onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} required className="bg-transparent h-10" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-message" className="text-sm font-medium">Message</Label>
          <Textarea id="contact-message" placeholder="Tell us what's on your mind..." value={form.message}
            onChange={e => setForm(p => ({ ...p, message: e.target.value }))} required rows={5} className="bg-transparent resize-none" />
        </div>
        <Button type="submit" className="w-full gap-2 font-semibold"
          style={{ background: "linear-gradient(135deg, oklch(0.52 0.28 295), oklch(0.45 0.25 280))" }}>
          <Send className="size-4" /> Send Message
        </Button>
      </form>
    </div>
  )
}

function PrivacyPage() {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-6">
        <strong className="text-foreground">Effective date:</strong> June 2026. This policy explains what information we collect, how we use it, and your rights.
      </p>

      <Section title="Information We Collect">
        <p>When you join our waitlist, we collect:</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li><strong className="text-foreground">Name</strong> — to personalise communications</li>
          <li><strong className="text-foreground">Email address</strong> — to send launch notifications and early-access invites</li>
          <li><strong className="text-foreground">Phone number</strong> (optional) — for SMS updates if you opt in</li>
          <li><strong className="text-foreground">Country</strong> (optional) — for regional insights</li>
          <li><strong className="text-foreground">Gaming platform preference</strong> (optional) — to prioritise platform features</li>
        </ul>
      </Section>

      <Section title="How We Use Your Data">
        <ul className="list-disc list-inside space-y-1">
          <li>Sending launch notifications and early-access invites</li>
          <li>Communicating product updates and milestones</li>
          <li>Understanding our audience to improve the platform</li>
          <li>We do not sell or share your personal data with third parties</li>
        </ul>
      </Section>

      <Section title="Third-Party Services">
        <p>We use the following services that may process your data:</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li><strong className="text-foreground">Supabase</strong> — secure database for storing waitlist submissions</li>
          <li><strong className="text-foreground">Netlify / Bolt</strong> — web hosting</li>
          <li><strong className="text-foreground">Google Analytics</strong> — anonymous usage statistics</li>
          <li><strong className="text-foreground">Discord</strong> — community platform (separate privacy policy applies)</li>
        </ul>
      </Section>

      <Section title="Cookies & Analytics">
        <p>We use essential cookies for site functionality and optional analytics cookies to understand traffic. See our Cookie Policy for full details.</p>
      </Section>

      <Section title="Your Rights">
        <ul className="list-disc list-inside space-y-1">
          <li>Access the data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data at any time</li>
          <li>Withdraw consent for marketing emails via the unsubscribe link</li>
        </ul>
        <p className="mt-2">To exercise these rights, contact us at <strong className="text-foreground">privacy@gameverse.gg</strong></p>
      </Section>

      <Section title="Data Retention">
        <p>We retain your data until the platform launches or until you request deletion. After launch, inactive waitlist entries are deleted 12 months post-launch.</p>
      </Section>
    </div>
  )
}

function TermsPage() {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-6">
        <strong className="text-foreground">Effective date:</strong> June 2026. By using this website, you agree to these terms.
      </p>

      <Section title="Acceptance of Terms">
        <p>By accessing or using the GameVerse website, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use this site.</p>
      </Section>

      <Section title="Website Use">
        <p>This website is a pre-launch information and waitlist platform. You may use it to:</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li>Learn about the GameVerse platform</li>
          <li>Join the waitlist for launch notifications</li>
          <li>Access links to our community channels</li>
        </ul>
      </Section>

      <Section title="Waitlist Expectations">
        <p>Joining the waitlist does not guarantee access to the GameVerse platform or beta. We will make every effort to invite waitlist members first, but we reserve the right to manage access as needed for platform stability and quality.</p>
        <p>Founding Member status (first 5,000 signups) grants priority early access and exclusive rewards, but does not constitute a contract or guarantee of specific features.</p>
      </Section>

      <Section title="Intellectual Property">
        <p>All content on this website — including the GameVerse name, logo, design, and written content — is owned by GameVerse and protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without express written permission.</p>
      </Section>

      <Section title="User Conduct">
        <p>You agree not to use this website to:</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li>Submit false or fraudulent information</li>
          <li>Attempt to gain unauthorised access to our systems</li>
          <li>Distribute spam or malicious content</li>
          <li>Violate any applicable laws or regulations</li>
        </ul>
      </Section>

      <Section title="Limitation of Liability">
        <p>GameVerse provides this website "as is" without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of this site.</p>
      </Section>

      <Section title="Changes to Service">
        <p>We may modify these terms at any time. Continued use of the website after changes constitutes acceptance of the new terms. We will post the updated date at the top of this page.</p>
      </Section>

      <Section title="Governing Law">
        <p>These terms are governed by applicable law. Any disputes shall be resolved through good-faith negotiation before pursuing formal legal remedies.</p>
      </Section>
    </div>
  )
}

function CookiePage() {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-6">
        This Cookie Policy explains how GameVerse uses cookies and similar technologies on our website.
      </p>

      <Section title="What Are Cookies?">
        <p>Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and understand how you use it.</p>
      </Section>

      <Section title="Essential Cookies">
        <p>These cookies are required for the website to function properly. They cannot be disabled.</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li><strong className="text-foreground">Theme preference</strong> — remembers your light/dark mode choice</li>
          <li><strong className="text-foreground">Session cookies</strong> — basic site functionality</li>
        </ul>
      </Section>

      <Section title="Analytics Cookies">
        <p>These optional cookies help us understand how visitors interact with our site. Data is aggregated and anonymous.</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li><strong className="text-foreground">Google Analytics</strong> — page views, session duration, traffic sources</li>
        </ul>
      </Section>

      <Section title="Preference Cookies">
        <p>These cookies store your preferences to improve your experience on return visits.</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li><strong className="text-foreground">gameverse-theme</strong> — your colour theme preference (light/dark)</li>
        </ul>
      </Section>

      <Section title="How to Manage Cookies">
        <p>You can control and delete cookies through your browser settings. Note that disabling essential cookies may affect site functionality.</p>
        <p className="mt-2">Browser guides:</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li>Chrome: Settings → Privacy & Security → Cookies</li>
          <li>Firefox: Settings → Privacy & Security → Cookies</li>
          <li>Safari: Preferences → Privacy</li>
          <li>Edge: Settings → Privacy, search, and services</li>
        </ul>
      </Section>
    </div>
  )
}

function GuidelinesPage() {
  const rules = [
    { title: "Be Respectful", desc: "Treat every member of the community with respect. Disagreements are fine — personal attacks, insults, and harassment are not." },
    { title: "No Harassment or Hate Speech", desc: "Content targeting individuals or groups based on race, ethnicity, gender, sexuality, religion, disability, or other protected characteristics will be removed and may result in a ban." },
    { title: "No Cheating or Malicious Content", desc: "Do not use cheats, exploits, or hacks in games. Do not share malware, phishing links, or content designed to harm other users." },
    { title: "No Spam", desc: "Do not post repetitive messages, self-promotional content, or irrelevant links. Respect the purpose of each community channel." },
    { title: "Protect Your Account", desc: "Never share your login credentials with anyone. Report suspected account compromises to our support team immediately." },
    { title: "Follow Moderator Instructions", desc: "Our moderators are here to keep the community safe and enjoyable. Follow their guidance promptly. If you believe a decision was unfair, use the official appeals process." },
    { title: "Keep It Safe for Everyone", desc: "Do not post NSFW, violent, or disturbing content. GameVerse is designed to be accessible to all ages and backgrounds." },
    { title: "Consequences", desc: "Violations may result in content removal, temporary mutes, temporary bans, or permanent bans depending on severity and frequency." },
  ]

  return (
    <div>
      <p className="text-sm text-muted-foreground mb-6">
        GameVerse is built on community. These guidelines exist to keep that community safe, welcoming, and fun for every member.
      </p>

      <div className="space-y-5">
        {rules.map((rule, i) => (
          <div key={rule.title} className="flex gap-4">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs font-black"
              style={{
                background: "oklch(0.52 0.28 295 / 15%)",
                border: "1px solid oklch(0.52 0.28 295 / 30%)",
                color: "oklch(0.52 0.28 295)",
                fontFamily: "Orbitron, sans-serif",
              }}
            >
              {i + 1}
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground mb-1">{rule.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{rule.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AITransparencyPage() {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-6">
        <strong className="text-foreground">Effective date:</strong> June 2026. GameVerse uses AI to enhance your gaming experience. This page explains how.
      </p>

      <Section title="Our AI Philosophy">
        <p>We believe AI should empower gamers, not replace the human element. Our AI systems are designed to help you discover games you'll love, connect with like-minded players, and express your unique gaming identity.</p>
        <p className="mt-2">We are committed to transparency about where and how AI is used on GameVerse.</p>
      </Section>

      <Section title="AI-Powered Features">
        <ul className="list-disc list-inside space-y-2">
          <li><strong className="text-foreground">Game Recommendations</strong> — Our AI analyzes your play history, preferences, and behavior to suggest games you might enjoy. This is opt-out capable in settings.</li>
          <li><strong className="text-foreground">AI-Generated Bios</strong> — We offer an optional tool to generate profile bios based on your gaming activity. You can edit or delete these at any time.</li>
          <li><strong className="text-foreground">Smart matchmaking</strong> — AI helps pair you with players of similar skill and playstyle for balanced matches.</li>
          <li><strong className="text-foreground">AI Game Generator (Experimental)</strong> — Our concept generator creates game ideas from your prompts. These are concepts only and may not reflect final playable games.</li>
          <li><strong className="text-foreground">Community Moderation Assist</strong> — AI assists human moderators by flagging potential policy violations. All decisions are reviewed by humans.</li>
        </ul>
      </Section>

      <Section title="Data Used by AI">
        <p>Our AI systems analyze:</p>
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li>Games you play and how long you play them</li>
          <li>Your ratings, reviews, and favorites</li>
          <li>Community interactions (clubs joined, posts liked)</li>
          <li>Profile information you choose to share</li>
        </ul>
        <p className="mt-2">We do not sell this data. It is used solely to improve your GameVerse experience.</p>
      </Section>

      <Section title="Human Oversight">
        <p>All AI-generated content is clearly labeled. Moderation decisions are reviewed by humans before action. You can appeal any automated decision through our support team.</p>
      </Section>

      <Section title="Your AI Privacy Controls">
        <ul className="list-disc list-inside space-y-1">
          <li>Disable personalized recommendations in Settings</li>
          <li>Request deletion of AI-generated content about you</li>
          <li>Opt out of AI training data collection in Privacy Settings</li>
          <li>Report inaccurate or problematic AI outputs</li>
        </ul>
      </Section>

      <Section title="AI Limitations">
        <p>Our AI is not perfect. It may make mistakes, suggest irrelevant games, or generate inaccurate bios. If you encounter issues, please report them via the feedback button or contact support.</p>
      </Section>

      <Section title="Third-Party AI Services">
        <p>Some AI features may use third-party APIs. These providers are contractually bound to data protection standards and do not retain or train on your data.</p>
      </Section>

      <div
        className="rounded-xl p-5 mt-2"
        style={{
          background: "oklch(0.65 0.25 320 / 8%)",
          border: "1px solid oklch(0.65 0.25 320 / 25%)",
        }}
      >
        <p className="text-sm text-muted-foreground">
          <span className="text-foreground font-semibold">Our promise:</span> We will never use AI to manipulate, deceive, or exploit users. AI exists to serve you — not the other way around.
        </p>
      </div>
    </div>
  )
}

// ─── Page registry ───────────────────────────────────────────────────────────

function StatusPage() {
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-6">
        This page displays the current operational status of GameVerse services. For real-time updates, check the main page status section.
      </p>
      <Section title="Service Status">
        <p>All core services are operating normally during the public beta phase. The status section on the main page shows live service health.</p>
      </Section>
      <Section title="Reporting Issues">
        <p>If you experience any service disruptions, please report them through the Feedback section or our Discord community.</p>
      </Section>
    </div>
  )
}

const PAGES: Record<NonNullable<PageId>, { title: string; content: React.ComponentType }> = {
  about: { title: "About GameVerse", content: AboutPage },
  contact: { title: "Contact Us", content: ContactPage },
  privacy: { title: "Privacy Policy", content: PrivacyPage },
  terms: { title: "Terms of Service", content: TermsPage },
  cookies: { title: "Cookie Policy", content: CookiePage },
  status: { title: "Platform Status", content: StatusPage },
  guidelines: { title: "Community Guidelines", content: GuidelinesPage },
  "ai-transparency": { title: "AI Transparency", content: AITransparencyPage },
}

// ─── Provider + Dialog ───────────────────────────────────────────────────────

export function SitePagesProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<PageId>(null)

  return (
    <PageContext.Provider value={{ open: setCurrent, close: () => setCurrent(null) }}>
      {children}

      <Dialog open={current !== null} onOpenChange={(open) => { if (!open) setCurrent(null) }}>
        <DialogContent
          className="max-w-2xl w-full"
          style={{
            background: "var(--background)",
            border: "1px solid var(--glass-border-color)",
            backdropFilter: "blur(20px)",
          }}
        >
          {current && (
            <>
              <DialogHeader>
                <DialogTitle
                  className="text-lg font-black gradient-text-purple"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  {PAGES[current].title}
                </DialogTitle>
              </DialogHeader>
              <ScrollArea className="max-h-[70vh] pr-4">
                {(() => {
                  const Content = PAGES[current].content
                  return <Content />
                })()}
              </ScrollArea>
            </>
          )}
        </DialogContent>
      </Dialog>
    </PageContext.Provider>
  )
}
