/*
# Add gaming_interests to newsletter_subscribers

1. Modified Tables
- `newsletter_subscribers`
  - Added `gaming_interests` (text[]) - array of selected gaming interests (RPG, FPS, Strategy, etc.)

2. Notes
- Column is nullable; existing rows get NULL (no interests selected)
- Uses Postgres text array type for multi-select
*/

ALTER TABLE newsletter_subscribers
ADD COLUMN IF NOT EXISTS gaming_interests text[] DEFAULT NULL;
