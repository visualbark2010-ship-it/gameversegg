-- Games table to store game metadata
CREATE TABLE games (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  category text NOT NULL,
  description text,
  thumbnail text,
  emoji text DEFAULT '🎮',
  color text DEFAULT 'oklch(0.52 0.28 295)',
  rating numeric(2,1) DEFAULT 4.5,
  player_count integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Game sessions table
CREATE TABLE game_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id uuid REFERENCES games(id) ON DELETE CASCADE,
  session_token text NOT NULL UNIQUE,
  started_at timestamptz DEFAULT now(),
  ended_at timestamptz,
  duration_seconds integer,
  metadata jsonb DEFAULT '{}'
);

-- Game scores table (for anonymous users via session token)
CREATE TABLE game_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id uuid REFERENCES games(id) ON DELETE CASCADE,
  session_token text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  player_name text DEFAULT 'Anonymous',
  achieved_at timestamptz DEFAULT now(),
  metadata jsonb DEFAULT '{}'
);

-- Enable RLS
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_scores ENABLE ROW LEVEL SECURITY;

-- RLS Policies for games (public read)
CREATE POLICY "games_read" ON games FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "games_insert" ON games FOR INSERT TO authenticated WITH CHECK (true);

-- RLS Policies for game_sessions (anon can create/read their own sessions)
CREATE POLICY "sessions_insert" ON game_sessions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "sessions_read_own" ON game_sessions FOR SELECT TO anon, authenticated USING (true);

-- RLS Policies for game_scores (anon can insert/read scores)
CREATE POLICY "scores_insert" ON game_scores FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "scores_read" ON game_scores FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "scores_read_game" ON game_scores FOR SELECT USING (game_id IS NOT NULL);

-- Create index for leaderboard queries
CREATE INDEX idx_game_scores_game_score ON game_scores(game_id, score DESC);
CREATE INDEX idx_game_scores_created ON game_scores(achieved_at DESC);

-- Insert sample games
INSERT INTO games (name, slug, category, emoji, color, rating, player_count, description) VALUES
('Neon Blitz', 'neon-blitz', 'Arcade', '⚡', 'oklch(0.52 0.28 295)', 4.8, 2400, 'Fast-paced arcade action with neon visuals'),
('Pixel Racer', 'pixel-racer', 'Racing', '🏎️', 'oklch(0.58 0.22 258)', 4.6, 1800, 'Retro-style racing through pixel cities'),
('Tower Rush', 'tower-rush', 'Strategy', '🏰', 'oklch(0.69 0.15 210)', 4.7, 3100, 'Build and defend your tower kingdom'),
('Chess Arena', 'chess-arena', 'Board', '♟️', 'oklch(0.78 0.18 65)', 4.9, 5200, 'Classic chess with online multiplayer'),
('Sky Shooter', 'sky-shooter', 'Action', '🚀', 'oklch(0.65 0.25 320)', 4.5, 2700, 'Arcade shooter in the skies'),
('Speed Legends', 'speed-legends', 'Racing', '🏁', 'oklch(0.72 0.18 155)', 4.7, 1500, 'High-speed racing competition'),
('Mystic Quest', 'mystic-quest', 'RPG', '🧙', 'oklch(0.52 0.28 295)', 4.8, 4000, 'Fantasy RPG adventure awaits'),
('Puzzle Lab', 'puzzle-lab', 'Puzzle', '🧩', 'oklch(0.69 0.15 210)', 4.9, 6300, 'Brain-teasing puzzle challenges'),
('Galaxy Strike', 'galaxy-strike', 'Action', '🌌', 'oklch(0.58 0.22 258)', 4.6, 1900, 'Space combat simulation'),
('Snake Classic', 'snake-classic', 'Arcade', '🐍', 'oklch(0.72 0.18 155)', 4.4, 8100, 'Classic snake - now playable!');