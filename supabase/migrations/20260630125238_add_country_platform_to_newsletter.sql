ALTER TABLE newsletter_subscribers
  ADD COLUMN IF NOT EXISTS country text,
  ADD COLUMN IF NOT EXISTS platform text;
