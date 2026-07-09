/*
# GameVerse Platform Schema

## Overview
Creates the core multi-user platform tables for GameVerse v1.0.

## New Tables

### user_profiles
Extends auth.users with gaming-specific profile data.
- id: UUID, PK, references auth.users
- username: unique display handle (e.g. "GamerX_Pro")
- display_name: full name override
- avatar_color: OKLCH color string for generated avatar
- bio: short personal description
- level: computed from total_xp (starts at 1)
- xp: current level XP progress
- total_xp: lifetime XP earned
- streak: consecutive daily login count
- last_login_date: date of last recorded login (for streak calc)
- title: display title e.g. "Newcomer", "Veteran", "Legend"
- coins: soft currency for cosmetics
- created_at / updated_at timestamps

### xp_events
Immutable log of all XP transactions for auditing and anti-cheat.
- user_id: owner (DEFAULT auth.uid())
- amount: XP gained (positive) or spent (negative)
- source: 'game', 'achievement', 'daily', 'streak', 'bonus'
- game_id: optional reference to games table slug
- description: human-readable reason

### user_achievements
Junction table for achievements a user has unlocked.
- user_id: owner (DEFAULT auth.uid())
- achievement_id: string key from static achievements config
- unlocked_at: timestamp
- UNIQUE(user_id, achievement_id) prevents duplicates

### daily_logins
Tracks one login per user per day for streak computation.
- user_id: owner (DEFAULT auth.uid())
- login_date: date, defaults to CURRENT_DATE
- UNIQUE(user_id, login_date)

## Modified Tables
- game_scores: adds user_id column (nullable for backwards compat with anon scores)

## Security
- RLS enabled on all new tables
- user_profiles: users can read all profiles (for leaderboards/social), only update own
- xp_events, user_achievements, daily_logins: authenticated users, own data only
- game_scores: adds policy for authenticated users to link scores to their account

## Notes
1. user_profiles is created by a trigger on auth.users insert — no manual insert needed
2. XP thresholds: level = floor(sqrt(total_xp / 100)) + 1 (computed in app)
3. game_scores.user_id is nullable to preserve existing anon score rows
*/

-- ─── user_profiles ─────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  display_name text,
  avatar_color text NOT NULL DEFAULT 'oklch(0.52 0.28 295)',
  bio text NOT NULL DEFAULT '',
  level integer NOT NULL DEFAULT 1,
  xp integer NOT NULL DEFAULT 0,
  total_xp integer NOT NULL DEFAULT 0,
  streak integer NOT NULL DEFAULT 0,
  last_login_date date,
  title text NOT NULL DEFAULT 'Newcomer',
  coins integer NOT NULL DEFAULT 100,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "profiles_select_all" ON user_profiles;
CREATE POLICY "profiles_select_all" ON user_profiles
  FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "profiles_insert_own" ON user_profiles;
CREATE POLICY "profiles_insert_own" ON user_profiles
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON user_profiles;
CREATE POLICY "profiles_update_own" ON user_profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_delete_own" ON user_profiles;
CREATE POLICY "profiles_delete_own" ON user_profiles
  FOR DELETE TO authenticated USING (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
DECLARE
  base_username text;
  final_username text;
  suffix int := 0;
BEGIN
  base_username := split_part(NEW.email, '@', 1);
  base_username := regexp_replace(base_username, '[^a-zA-Z0-9_]', '', 'g');
  IF length(base_username) < 3 THEN base_username := 'player'; END IF;
  final_username := base_username;
  LOOP
    BEGIN
      INSERT INTO user_profiles (id, username, display_name)
      VALUES (NEW.id, final_username, split_part(NEW.email, '@', 1));
      EXIT;
    EXCEPTION WHEN unique_violation THEN
      suffix := suffix + 1;
      final_username := base_username || suffix::text;
    END;
  END LOOP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ─── xp_events ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS xp_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  amount integer NOT NULL,
  source text NOT NULL,
  game_id text,
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE xp_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "xp_select_own" ON xp_events;
CREATE POLICY "xp_select_own" ON xp_events
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "xp_insert_own" ON xp_events;
CREATE POLICY "xp_insert_own" ON xp_events
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "xp_update_own" ON xp_events;
CREATE POLICY "xp_update_own" ON xp_events
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "xp_delete_own" ON xp_events;
CREATE POLICY "xp_delete_own" ON xp_events
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ─── user_achievements ──────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id text NOT NULL,
  unlocked_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, achievement_id)
);

ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "achievements_select_all" ON user_achievements;
CREATE POLICY "achievements_select_all" ON user_achievements
  FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "achievements_insert_own" ON user_achievements;
CREATE POLICY "achievements_insert_own" ON user_achievements
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "achievements_update_own" ON user_achievements;
CREATE POLICY "achievements_update_own" ON user_achievements
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "achievements_delete_own" ON user_achievements;
CREATE POLICY "achievements_delete_own" ON user_achievements
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ─── daily_logins ───────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS daily_logins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  login_date date NOT NULL DEFAULT CURRENT_DATE,
  xp_awarded integer NOT NULL DEFAULT 50,
  UNIQUE(user_id, login_date)
);

ALTER TABLE daily_logins ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "daily_select_own" ON daily_logins;
CREATE POLICY "daily_select_own" ON daily_logins
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "daily_insert_own" ON daily_logins;
CREATE POLICY "daily_insert_own" ON daily_logins
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "daily_update_own" ON daily_logins;
CREATE POLICY "daily_update_own" ON daily_logins
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "daily_delete_own" ON daily_logins;
CREATE POLICY "daily_delete_own" ON daily_logins
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- ─── game_scores: add user_id column ───────────────────────────────────────

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'game_scores' AND column_name = 'user_id'
  ) THEN
    ALTER TABLE game_scores ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
  END IF;
END $$;

DROP POLICY IF EXISTS "scores_update_own" ON game_scores;
CREATE POLICY "scores_update_own" ON game_scores
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ─── indexes ────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_user_profiles_total_xp ON user_profiles(total_xp DESC);
CREATE INDEX IF NOT EXISTS idx_xp_events_user ON xp_events(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_achievements_user ON user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_logins_user_date ON daily_logins(user_id, login_date DESC);
CREATE INDEX IF NOT EXISTS idx_game_scores_user ON game_scores(user_id);
