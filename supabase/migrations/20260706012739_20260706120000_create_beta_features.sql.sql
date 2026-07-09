/*
# Create Beta Features Tables

1. Overview
This migration creates tables for GameVerse's public beta features including:
- Feedback & Suggestions system
- Community Questions (Ask Your Question feature)
- Beta Tester Achievements/Badges
- Game Requests
- Beta Statistics tracking
- Developer Blog/Changelog
- Social Media Configuration

2. New Tables
- `feedback_submissions` - User feedback submissions during beta
  - Categories: Bug Report, Feature Request, UI/UX Improvement, Performance, Game Request, AI Feature, Other
  - Status tracking: pending, in_review, acknowledged, resolved, closed
  - Optional screenshot URLs
  
- `community_questions` - User-submitted questions from FAQ section
  - Questions awaiting review before potential addition to FAQ
  
- `beta_achievements` - Achievement definitions for beta testers
  - Founder, Beta Tester, Feedback Contributor, Early Supporter badges
  
- `user_achievements` - Achievement grants to users
  - Links users to earned achievements
  
- `game_requests` - User game suggestion submissions
  - Game name, category, reason fields
  
- `beta_statistics` - Platform-wide beta metrics
  - Single-row table for global counters
  
- `dev_blog_posts` - Developer blog and changelog entries
  - Post type: dev_note, behind_scenes, technical, ui_progress, infrastructure, changelog
  - Version tracking for changelog entries
  
- `social_media_links` - Configurable social media links
  - Platform name, URL, is_active, coming_soon status

3. Security
- RLS enabled on all tables
- Owner-scoped policies for user-owned tables (feedback, questions, game requests, achievements)
- Public read for blog posts, statistics, social media
- Authenticated-only writes for user submissions

4. Notes
- All user-owned tables have user_id defaults to auth.uid() for seamless inserts
- Statistics table is public read, authenticated admin write
- Blog posts are public read
*/

-- ════════════════════════════════════════════════════════════════════════════
-- FEEDBACK SUBMISSIONS
-- ════════════════════════════════════════════════════════════════════════════

CREATE TYPE feedback_category AS ENUM (
  'bug_report',
  'feature_request', 
  'ui_ux_improvement',
  'performance',
  'game_request',
  'ai_feature',
  'other'
);

CREATE TYPE feedback_status AS ENUM (
  'pending',
  'in_review',
  'acknowledged',
  'resolved',
  'closed'
);

CREATE TABLE IF NOT EXISTS feedback_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  category feedback_category NOT NULL DEFAULT 'other',
  status feedback_status NOT NULL DEFAULT 'pending',
  screenshot_urls text[] DEFAULT '{}',
  admin_response text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE feedback_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users_read_own_feedback" ON feedback_submissions;
CREATE POLICY "users_read_own_feedback" ON feedback_submissions FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "users_insert_feedback" ON feedback_submissions;
CREATE POLICY "users_insert_feedback" ON feedback_submissions FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "users_update_own_feedback" ON feedback_submissions;
CREATE POLICY "users_update_own_feedback" ON feedback_submissions FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ════════════════════════════════════════════════════════════════════════════
-- COMMUNITY QUESTIONS (Ask Your Question feature)
-- ════════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS community_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  question text NOT NULL,
  email text,
  is_reviewed boolean NOT NULL DEFAULT false,
  is_added_to_faq boolean NOT NULL DEFAULT false,
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE community_questions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users_read_own_questions" ON community_questions;
CREATE POLICY "users_read_own_questions" ON community_questions FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "anyone_insert_questions" ON community_questions;
CREATE POLICY "anyone_insert_questions" ON community_questions FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- ════════════════════════════════════════════════════════════════════════════
-- BETA ACHIEVEMENTS
-- ════════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS beta_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  icon_url text,
  color text NOT NULL DEFAULT 'oklch(0.52 0.28 295)',
  requirement_type text NOT NULL, -- 'signup_date', 'feedback_count', 'early_signup', etc
  requirement_value int DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Seed initial achievements
INSERT INTO beta_achievements (name, slug, description, color, requirement_type, sort_order) VALUES
  ('Founder', 'founder', 'Joined before the official GameVerse launch (Aug 15 – Dec 31, 2026)', 'oklch(0.78 0.18 65)', 'signup_date', 1),
  ('Beta Tester', 'beta_tester', 'Participated in public beta testing', 'oklch(0.72 0.18 155)', 'beta_participant', 2),
  ('Feedback Contributor', 'feedback_contributor', 'Submitted valuable feedback during beta', 'oklch(0.69 0.15 210)', 'feedback_count', 3),
  ('Early Supporter', 'early_supporter', 'Joined the waitlist and newsletter', 'oklch(0.65 0.25 320)', 'early_signup', 4),
  ('First Game Played', 'first_game', 'Played your first game on GameVerse', 'oklch(0.52 0.28 295)', 'games_played', 5),
  ('Community Member', 'community_member', 'Joined your first community', 'oklch(0.58 0.22 258)', 'community_joined', 6)
ON CONFLICT (slug) DO NOTHING;

-- User-Achievement junction table
CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id uuid NOT NULL REFERENCES beta_achievements(id) ON DELETE CASCADE,
  earned_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, achievement_id)
);

ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users_read_own_achievements" ON user_achievements;
CREATE POLICY "users_read_own_achievements" ON user_achievements FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "users_insert_own_achievements" ON user_achievements;
CREATE POLICY "users_insert_own_achievements" ON user_achievements FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- Public read on achievements table
ALTER TABLE beta_achievements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_achievements" ON beta_achievements;
CREATE POLICY "public_read_achievements" ON beta_achievements FOR SELECT
  TO anon, authenticated USING (is_active = true);

-- ════════════════════════════════════════════════════════════════════════════
-- GAME REQUESTS
-- ════════════════════════════════════════════════════════════════════════════

CREATE TYPE game_category AS ENUM (
  'arcade',
  'puzzle',
  'strategy',
  'action',
  'adventure',
  'sports',
  'racing',
  'card_board',
  'trivia',
  'multiplayer',
  'other'
);

CREATE TABLE IF NOT EXISTS game_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  game_name text NOT NULL,
  category game_category NOT NULL DEFAULT 'other',
  reason text,
  votes int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE game_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users_read_game_requests" ON game_requests;
CREATE POLICY "users_read_game_requests" ON game_requests FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "users_insert_game_requests" ON game_requests;
CREATE POLICY "users_insert_game_requests" ON game_requests FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- ════════════════════════════════════════════════════════════════════════════
-- BETA STATISTICS
-- ════════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS beta_statistics (
  id int PRIMARY KEY DEFAULT 1,
  users_registered int NOT NULL DEFAULT 0,
  games_available int NOT NULL DEFAULT 0,
  communities_created int NOT NULL DEFAULT 0,
  feedback_received int NOT NULL DEFAULT 0,
  countries_joined int NOT NULL DEFAULT 0,
  hours_played bigint NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (id = 1) -- Ensure only one row
);

-- Initialize statistics row
INSERT INTO beta_statistics (id, users_registered, games_available) VALUES (1, 0, 0)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE beta_statistics ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_statistics" ON beta_statistics;
CREATE POLICY "public_read_statistics" ON beta_statistics FOR SELECT
  TO anon, authenticated USING (true);

-- ════════════════════════════════════════════════════════════════════════════
-- DEVELOPER BLOG / CHANGELOG
-- ════════════════════════════════════════════════════════════════════════════

CREATE TYPE blog_post_type AS ENUM (
  'dev_note',
  'behind_scenes',
  'technical',
  'ui_progress',
  'infrastructure',
  'changelog'
);

CREATE TABLE IF NOT EXISTS dev_blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text NOT NULL,
  post_type blog_post_type NOT NULL DEFAULT 'dev_note',
  version text, -- For changelog entries: "0.1.0", etc
  is_published boolean NOT NULL DEFAULT true,
  published_at timestamptz,
  author_name text DEFAULT 'GameVerse Team',
  cover_image_url text,
  tags text[] DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE dev_blog_posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_blog_posts" ON dev_blog_posts;
CREATE POLICY "public_read_blog_posts" ON dev_blog_posts FOR SELECT
  TO anon, authenticated USING (is_published = true);

-- ════════════════════════════════════════════════════════════════════════════
-- SOCIAL MEDIA LINKS
-- ════════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS social_media_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL UNIQUE,
  display_name text NOT NULL,
  url text,
  icon_name text NOT NULL, -- lucide icon name
  is_active boolean NOT NULL DEFAULT false,
  coming_soon boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Seed social media platforms
INSERT INTO social_media_links (platform, display_name, url, icon_name, sort_order) VALUES
  ('discord', 'Discord', 'https://discord.gg/gameverse', 'MessageSquare', 1),
  ('twitter', 'X (Twitter)', NULL, 'Share2', 2),
  ('instagram', 'Instagram', NULL, 'Camera', 3),
  ('youtube', 'YouTube', NULL, 'Video', 4),
  ('tiktok', 'TikTok', NULL, 'Music2', 5),
  ('facebook', 'Facebook', NULL, 'Facebook', 6),
  ('linkedin', 'LinkedIn', NULL, 'Linkedin', 7),
  ('github', 'GitHub', NULL, 'Github', 8),
  ('reddit', 'Reddit', NULL, 'MessageCircle', 9),
  ('twitch', 'Twitch', NULL, 'Twitch', 10)
ON CONFLICT (platform) DO NOTHING;

ALTER TABLE social_media_links ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_social_media" ON social_media_links;
CREATE POLICY "public_read_social_media" ON social_media_links FOR SELECT
  TO anon, authenticated USING (true);

-- ════════════════════════════════════════════════════════════════════════════
-- TIMELINE EVENTS (Beta Timeline)
-- ════════════════════════════════════════════════════════════════════════════

CREATE TYPE timeline_event_status AS ENUM (
  'upcoming',
  'active',
  'completed'
);

CREATE TABLE IF NOT EXISTS timeline_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  event_date timestamptz NOT NULL,
  end_date timestamptz,
  status timeline_event_status NOT NULL DEFAULT 'upcoming',
  icon_name text NOT NULL DEFAULT 'Calendar',
  color text NOT NULL DEFAULT 'oklch(0.52 0.28 295)',
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Seed timeline events
INSERT INTO timeline_events (title, description, event_date, status, icon_name, color, sort_order) VALUES
  ('Public Beta Website Opens', 'The GameVerse public beta website goes live for early testing', '2026-08-15 00:01:00+05:30', 'upcoming', 'Rocket', 'oklch(0.72 0.18 155)', 1),
  ('Feedback & Suggestions Portal Opens', 'Share your ideas, report bugs, and help shape GameVerse', '2026-08-28 00:01:00+05:30', 'upcoming', 'MessageSquare', 'oklch(0.52 0.28 295)', 2),
  ('Feedback & Suggestions Portal Closes', 'Final day to submit feedback before review period', '2026-11-30 23:59:00+05:30', 'upcoming', 'AlertCircle', 'oklch(0.78 0.18 65)', 3),
  ('Public Beta Website Closes', 'Beta ends as we prepare for the official launch', '2026-12-12 23:59:00+05:30', 'upcoming', 'XCircle', 'oklch(0.65 0.25 320)', 4),
  ('Official GameVerse Launch', 'GameVerse officially launches to the world', '2027-01-01 00:01:00+05:30', 'upcoming', 'Sparkles', 'oklch(0.52 0.28 295)', 5)
ON CONFLICT DO NOTHING;

ALTER TABLE timeline_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_timeline" ON timeline_events;
CREATE POLICY "public_read_timeline" ON timeline_events FOR SELECT
  TO anon, authenticated USING (is_active = true);

-- ════════════════════════════════════════════════════════════════════════════
-- PLATFORM STATUS
-- ════════════════════════════════════════════════════════════════════════════

CREATE TYPE service_status AS ENUM (
  'online',
  'testing',
  'preview',
  'beta',
  'maintenance',
  'offline'
);

CREATE TABLE IF NOT EXISTS platform_status (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name text NOT NULL UNIQUE,
  display_name text NOT NULL,
  status service_status NOT NULL DEFAULT 'online',
  description text,
  icon_name text NOT NULL DEFAULT 'Activity',
  sort_order int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Seed platform status
INSERT INTO platform_status (service_name, display_name, status, description, icon_name, sort_order) VALUES
  ('website', 'Website', 'online', 'Main website operational', 'Globe', 1),
  ('authentication', 'Authentication', 'online', 'Sign in/sign up working', 'Lock', 2),
  ('game_servers', 'Game Servers', 'testing', 'Games in testing phase', 'Gamepad2', 3),
  ('ai_assistant', 'AI Assistant', 'preview', 'AI features in preview', 'Bot', 4),
  ('communities', 'Communities', 'preview', 'Community features in preview', 'Users', 5),
  ('music', 'Music', 'beta', 'Background music in beta', 'Music', 6)
ON CONFLICT (service_name) DO NOTHING;

ALTER TABLE platform_status ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_platform_status" ON platform_status;
CREATE POLICY "public_read_platform_status" ON platform_status FOR SELECT
  TO anon, authenticated USING (true);

-- ════════════════════════════════════════════════════════════════════════════
-- INDEXES
-- ════════════════════════════════════════════════════════════════════════════

CREATE INDEX IF NOT EXISTS idx_feedback_user ON feedback_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON feedback_submissions(status);
CREATE INDEX IF NOT EXISTS idx_feedback_category ON feedback_submissions(category);
CREATE INDEX IF NOT EXISTS idx_questions_user ON community_questions(user_id);
CREATE INDEX IF NOT EXISTS idx_achievements_user ON user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_game_requests_user ON game_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_type ON dev_blog_posts(post_type);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON dev_blog_posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_timeline_date ON timeline_events(event_date);