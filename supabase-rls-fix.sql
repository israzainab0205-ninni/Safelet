-- Comprehensive RLS fix for parent email validation
-- Run this in your Supabase SQL Editor

-- 1. First, check current RLS status
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'users';

-- 2. Temporarily disable RLS to test
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- 3. Drop all existing policies
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can read their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;
DROP POLICY IF EXISTS "Parents can read their children" ON public.users;
DROP POLICY IF EXISTS "Public read access for parent validation" ON public.users;

-- 4. Create new, more permissive policies

-- Allow anyone to read user profiles for parent validation
CREATE POLICY "Public read access for parent validation" ON public.users
FOR SELECT USING (true);

-- Allow users to insert their own profile
CREATE POLICY "Users can insert their own profile" ON public.users
FOR INSERT WITH CHECK (auth.uid() = id);

-- Allow users to read their own profile
CREATE POLICY "Users can read their own profile" ON public.users
FOR SELECT USING (auth.uid() = id);

-- Allow users to update their own profile
CREATE POLICY "Users can update their own profile" ON public.users
FOR UPDATE USING (auth.uid() = id);

-- Allow parents to read their children's profiles
CREATE POLICY "Parents can read their children" ON public.users
FOR SELECT USING (
  auth.uid() = id OR 
  (SELECT role FROM public.users WHERE id = auth.uid()) = 'parent' AND parent_id = auth.uid()
);

-- 5. Re-enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 6. Test the query that was failing
SELECT id, name, email, role, created_at
FROM public.users 
WHERE email = 'murtaja728@gmail.com' 
AND role = 'parent';

-- 7. Verify policies are working
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename = 'users';

-- 8. If still having issues, try this alternative approach
-- Create a function that bypasses RLS for parent validation
CREATE OR REPLACE FUNCTION public.validate_parent_email(parent_email TEXT)
RETURNS TABLE(
  id UUID,
  name TEXT,
  email TEXT,
  role TEXT,
  created_at TIMESTAMP WITH TIME ZONE
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    u.id,
    u.name,
    u.email,
    u.role,
    u.created_at
  FROM public.users u
  WHERE u.email = parent_email 
    AND u.role = 'parent';
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION public.validate_parent_email(TEXT) TO authenticated;

-- 9. Test the function
SELECT * FROM public.validate_parent_email('murtaja728@gmail.com');

