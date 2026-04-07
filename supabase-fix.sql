-- Fix Supabase 403 errors and RLS policies
-- Run this in your Supabase SQL Editor

-- 1. Check current RLS status
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename IN ('users', 'allowances', 'goals', 'savings');

-- 2. Temporarily disable RLS for testing
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.allowances DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.goals DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.savings DISABLE ROW LEVEL SECURITY;

-- 3. Create proper RLS policies for users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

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

-- 4. Create RLS policies for allowances table
ALTER TABLE public.allowances ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their allowances" ON public.allowances
FOR ALL USING (
  auth.uid() = parent_id OR 
  auth.uid() = child_id OR
  (SELECT role FROM public.users WHERE id = auth.uid()) = 'parent'
);

-- 5. Create RLS policies for goals table
ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their goals" ON public.goals
FOR ALL USING (
  auth.uid() = user_id OR
  (SELECT role FROM public.users WHERE id = auth.uid()) = 'parent'
);

-- 6. Create RLS policies for savings table
ALTER TABLE public.savings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their savings" ON public.savings
FOR ALL USING (
  auth.uid() = user_id OR
  (SELECT role FROM public.users WHERE id = auth.uid()) = 'parent'
);

-- 7. Verify policies are created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename IN ('users', 'allowances', 'goals', 'savings');

