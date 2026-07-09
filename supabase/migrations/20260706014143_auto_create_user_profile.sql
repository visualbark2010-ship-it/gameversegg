/*
# Auto-create user profile on signup

1. Purpose
- Automatically creates a user_profiles entry when a new user signs up via Supabase Auth
- Ensures the profile is available immediately after authentication without client-side logic

2. Implementation
- Creates a PostgreSQL trigger function `handle_new_user()` 
- Trigger fires AFTER INSERT on auth.users
- Inserts a new row into public.user_profiles with:
  - id = new user's uuid (from auth.users)
  - username = email prefix (first part before @)
  - avatar_color = random neon color selection

3. Security
- Trigger runs with SECURITY DEFINER (elevated privileges)
- Necessary because the trigger executes in auth schema context
- Only fires on INSERT operations
*/

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, username, display_name, avatar_color, bio, level, xp, total_xp, streak, title, coins, created_at, updated_at)
  VALUES (
    NEW.id,
    COALESCE(
      -- Try to use email prefix as username
      CASE 
        WHEN NEW.email IS NOT NULL THEN LOWER(SPLIT_PART(NEW.email, '@', 1))
        ELSE 'user_' || LEFT(NEW.id::text, 8)
      END,
      'user_' || LEFT(NEW.id::text, 8)
    ),
    -- Display name = email prefix with proper casing
    CASE 
      WHEN NEW.email IS NOT NULL THEN INITCAP(SPLIT_PART(NEW.email, '@', 1))
      ELSE 'New User'
    END,
    -- Random neon color for avatar
    (ARRAY[
      'oklch(0.52 0.28 295)',  -- purple
      'oklch(0.58 0.22 258)',  -- blue
      'oklch(0.69 0.15 210)',  -- cyan
      'oklch(0.65 0.25 320)',  -- pink
      'oklch(0.72 0.18 155)',  -- green
      'oklch(0.78 0.18 65)'    -- gold
    ])[1 + floor(random() * 6)::int],
    '',   -- bio
    1,    -- level
    0,    -- xp
    0,    -- total_xp
    0,    -- streak
    'Newcomer',  -- title
    100,  -- coins (starting balance)
    now(),
    now()
  );
  RETURN NEW;
END;
$$;

-- Drop existing trigger if any, then create
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();
