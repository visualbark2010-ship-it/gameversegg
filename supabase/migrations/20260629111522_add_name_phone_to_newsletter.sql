/*
# Add full_name and phone to newsletter_subscribers

Extends the existing newsletter_subscribers table with contact details
needed for launch notifications.

1. Modified Tables
   - `newsletter_subscribers`
     - Added `full_name` (text, nullable — existing rows have no name)
     - Added `phone` (text, nullable — existing rows have no phone)

2. Notes
   - Both columns are nullable at the DB level to avoid breaking existing rows.
   - The frontend form will enforce them as required fields before submission.
   - No RLS changes needed — existing INSERT policy already covers the new columns.
*/

ALTER TABLE newsletter_subscribers ADD COLUMN IF NOT EXISTS full_name text;
ALTER TABLE newsletter_subscribers ADD COLUMN IF NOT EXISTS phone text;
