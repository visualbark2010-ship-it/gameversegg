/*
# Create Site Progress Tracking

1. New Tables
- `site_progress` - tracks daily development progress stats
- `progress_history` - stores historical progress snapshots

2. Security
- Enable RLS on all tables
- Public read access (anon + authenticated)
- Only service role can write

This allows tracking daily progress updates that display on the live site.
*/

CREATE TABLE IF NOT EXISTS site_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  feature_name text NOT NULL UNIQUE,
  progress_value integer NOT NULL DEFAULT 0 CHECK (progress_value >= 0 AND progress_value <= 100),
  color text NOT NULL DEFAULT 'oklch(0.52 0.28 295)',
  display_order integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  updated_by text
);

CREATE TABLE IF NOT EXISTS progress_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  snapshot_date date NOT NULL DEFAULT CURRENT_DATE,
  progress_data jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE site_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_site_progress" ON site_progress;
CREATE POLICY "public_read_site_progress" ON site_progress FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_progress_history" ON progress_history;
CREATE POLICY "public_read_progress_history" ON progress_history FOR SELECT
  TO anon, authenticated USING (true);

-- Insert default progress data with realistic values
INSERT INTO site_progress (feature_name, progress_value, color, display_order) VALUES
  ('Website', 100, 'oklch(0.72 0.18 155)', 1),
  ('Authentication', 85, 'oklch(0.52 0.28 295)', 2),
  ('Profiles', 70, 'oklch(0.58 0.22 258)', 3),
  ('Games', 55, 'oklch(0.69 0.15 210)', 4),
  ('Leaderboards', 60, 'oklch(0.65 0.25 320)', 5),
  ('Communities', 35, 'oklch(0.78 0.18 65)', 6),
  ('AI Assistant', 25, 'oklch(0.72 0.19 50)', 7)
ON CONFLICT (feature_name) DO UPDATE SET
  progress_value = EXCLUDED.progress_value,
  updated_at = now();
