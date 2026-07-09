/*
# Create newsletter_subscribers table

Single-tenant no-auth table for collecting GameVerse launch notification emails.

1. New Tables
   - `newsletter_subscribers`
     - `id` (uuid, primary key, auto-generated)
     - `email` (text, unique, not null)
     - `created_at` (timestamptz, default now())

2. Security
   - Enable RLS on `newsletter_subscribers`.
   - Allow anon + authenticated INSERT so unauthenticated visitors can subscribe.
   - No SELECT policy for anon — emails are only readable via service role / Supabase dashboard.

3. Notes
   - This is a public-facing subscribe form; no auth required.
   - Duplicate emails are rejected by the UNIQUE constraint on `email`.
*/

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_newsletter" ON newsletter_subscribers;
CREATE POLICY "anon_insert_newsletter" ON newsletter_subscribers
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);
