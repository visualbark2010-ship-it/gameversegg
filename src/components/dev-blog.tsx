import { useState, useEffect } from "react"
import {
  Code2,
  Sparkles,
  Wrench,
  Calendar,
  User,
  Tag,
  ChevronRight,
  BookOpen,
  Zap,
  Layers,
  Server,
  FileText,
  X,
  Clock,
} from "lucide-react"
import { supabase } from "@/lib/supabase"

type PostType = "dev_note" | "behind_scenes" | "technical" | "ui_progress" | "infrastructure" | "changelog"

interface DevBlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  post_type: PostType
  version: string | null
  is_published: boolean
  published_at: string | null
  author_name: string | null
  cover_image_url: string | null
  tags: string[] | null
  created_at: string
  updated_at: string
}

const TYPE_CONFIG: Record<PostType, { icon: typeof Code2; label: string; color: string; bg: string }> = {
  dev_note: {
    icon: Code2,
    label: "Dev Note",
    color: "oklch(0.52 0.28 295)",
    bg: "oklch(0.52 0.28 295 / 12%)",
  },
  behind_scenes: {
    icon: Sparkles,
    label: "Behind the Scenes",
    color: "oklch(0.65 0.25 320)",
    bg: "oklch(0.65 0.25 320 / 12%)",
  },
  technical: {
    icon: Server,
    label: "Technical",
    color: "oklch(0.58 0.22 258)",
    bg: "oklch(0.58 0.22 258 / 12%)",
  },
  ui_progress: {
    icon: Layers,
    label: "UI Progress",
    color: "oklch(0.69 0.15 210)",
    bg: "oklch(0.69 0.15 210 / 12%)",
  },
  infrastructure: {
    icon: Wrench,
    label: "Infrastructure",
    color: "oklch(0.72 0.18 155)",
    bg: "oklch(0.72 0.18 155 / 12%)",
  },
  changelog: {
    icon: FileText,
    label: "Changelog",
    color: "oklch(0.78 0.18 65)",
    bg: "oklch(0.78 0.18 65 / 12%)",
  },
}

function PostTypeFilter({
  active,
  onChange,
}: {
  active: PostType | "all"
  onChange: (type: PostType | "all") => void
}) {
  const types: (PostType | "all")[] = [
    "all",
    "dev_note",
    "behind_scenes",
    "technical",
    "ui_progress",
    "infrastructure",
    "changelog",
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {types.map((type) => {
        const config = type === "all" ? null : TYPE_CONFIG[type]
        const isActive = active === type

        return (
          <button
            key={type}
            onClick={() => onChange(type)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
            style={{
              background: isActive
                ? config?.color || "oklch(0.52 0.28 295 / 15%)"
                : "var(--glass-surface)",
              border: `1px solid ${isActive ? (config?.color || "oklch(0.52 0.28 295)") : "var(--glass-border-color)"}`,
              color: isActive ? config?.color || "oklch(0.52 0.28 295)" : "var(--muted-foreground)",
            }}
          >
            {type === "all" ? "All Posts" : config?.label || type}
          </button>
        )
      })}
    </div>
  )
}

function BlogPostCard({ post, onClick }: { post: DevBlogPost; onClick: () => void }) {
  const config = TYPE_CONFIG[post.post_type]
  const Icon = config.icon

  const formatDate = (date: string | null) => {
    if (!date) return ""
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <button
      onClick={onClick}
      className="w-full text-left rounded-xl p-5 transition-all card-zoom group"
      style={{
        background: "var(--glass-surface)",
        border: "1px solid var(--glass-border-color)",
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          {/* Type badge */}
          <div
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold mb-2"
            style={{
              background: config.bg,
              border: `1px solid ${config.color.replace(")", " / 25%)")}`,
              color: config.color,
            }}
          >
            <Icon className="size-3" />
            {config.label}
          </div>

          {/* Title */}
          <h3
            className="text-base font-bold text-foreground mb-1 group-hover:text-neon-purple transition-colors line-clamp-2"
          >
            {post.title}
            {post.version && (
              <span
                className="ml-2 text-xs font-mono"
                style={{ color: config.color }}
              >
                v{post.version}
              </span>
            )}
          </h3>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {post.excerpt}
            </p>
          )}
        </div>

        <ChevronRight
          className="size-5 text-muted-foreground/30 group-hover:text-neon-purple group-hover:translate-x-1 transition-all shrink-0"
        />
      </div>

      {/* Footer */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Calendar className="size-3" />
          <span>{formatDate(post.published_at || post.created_at)}</span>
        </div>

        {post.author_name && (
          <div className="flex items-center gap-1.5">
            <User className="size-3" />
            <span>{post.author_name}</span>
          </div>
        )}

        {post.tags && post.tags.length > 0 && (
          <div className="flex items-center gap-1">
            <Tag className="size-3" />
            <span className="line-clamp-1">{post.tags.slice(0, 2).join(", ")}</span>
          </div>
        )}
      </div>
    </button>
  )
}

function BlogPostModal({
  post,
  onClose,
}: {
  post: DevBlogPost
  onClose: () => void
}) {
  const config = TYPE_CONFIG[post.post_type]
  const Icon = config.icon

  const formatDate = (date: string | null) => {
    if (!date) return ""
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4"
      style={{ background: "oklch(0 0 0 / 90%)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl overflow-hidden"
        style={{
          background: "var(--background)",
          border: `1px solid ${config.color.replace(")", " / 30%)")}`,
          boxShadow: `0 0 60px ${config.color.replace(")", " / 15%)")}`,
        }}
      >
        {/* Header */}
        <div
          className="px-6 py-5 border-b sticky top-0 z-10"
          style={{
            borderColor: "var(--glass-border-color)",
            background: config.bg,
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="size-4 text-muted-foreground" />
          </button>

          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold mb-3"
            style={{
              background: config.color.replace(")", " / 15%)"),
              border: `1px solid ${config.color.replace(")", " / 30%)")}`,
              color: config.color,
            }}
          >
            <Icon className="size-3.5" />
            {config.label}
          </div>

          <h2
            className="text-xl font-bold text-foreground pr-8"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            {post.title}
          </h2>

          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="size-3" />
              <span>{formatDate(post.published_at || post.created_at)}</span>
            </div>
            {post.author_name && (
              <div className="flex items-center gap-1.5">
                <User className="size-3" />
                <span>{post.author_name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(85vh-140px)]">
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {post.content.split("\n").map((paragraph, i) => (
              <p key={i} className="text-foreground/80 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-border">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "var(--glass-surface)",
                    border: "1px solid var(--glass-border-color)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function DevBlogSection() {
  const [posts, setPosts] = useState<DevBlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<PostType | "all">("all")
  const [selectedPost, setSelectedPost] = useState<DevBlogPost | null>(null)

  useEffect(() => {
    async function fetchPosts() {
      let query = supabase
        .from("dev_blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false })

      if (filter !== "all") {
        query = query.eq("post_type", filter)
      }

      const { data } = await query
      if (data) setPosts(data as DevBlogPost[])
      setLoading(false)
    }
    fetchPosts()
  }, [filter])

  if (loading) {
    return (
      <section id="dev-blog" className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-40 rounded-xl animate-pulse"
                style={{ background: "var(--glass-surface)" }}
              />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (posts.length === 0) {
    return (
      <section id="dev-blog" className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
            style={{
              background: "oklch(0.52 0.28 295 / 15%)",
              border: "1px solid oklch(0.52 0.28 295 / 30%)",
            }}
          >
            <BookOpen className="size-7 text-neon-purple" />
          </div>
          <h2
            className="text-2xl font-bold text-foreground mb-3"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            Developer Blog
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Stay updated with the latest development news, behind-the-scenes content, and platform updates from the GameVerse team.
          </p>

          <div
            className="mt-8 p-6 rounded-xl text-center"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <Zap className="size-8 mx-auto mb-3 text-neon-gold" />
            <p className="text-sm text-muted-foreground">
              First dev posts coming soon! Check back after the public beta opens.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="dev-blog" className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8" data-reveal="up">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
            style={{
              background: "oklch(0.52 0.28 295 / 15%)",
              border: "1px solid oklch(0.52 0.28 295 / 30%)",
            }}
          >
            <BookOpen className="size-6 text-neon-purple" />
          </div>
          <h2
            className="section-title gradient-text-purple mb-3"
          >
            Developer Blog
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Behind-the-scenes updates, technical deep-dives, and platform changelogs directly from the GameVerse team.
          </p>
        </div>

        {/* Filter */}
        <div className="mb-6" data-reveal="fade">
          <PostTypeFilter active={filter} onChange={setFilter} />
        </div>

        {/* Posts grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          data-reveal-stagger
        >
          {posts.map((post) => (
            <BlogPostCard
              key={post.id}
              post={post}
              onClick={() => setSelectedPost(post)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedPost && (
        <BlogPostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
      )}
    </section>
  )
}
