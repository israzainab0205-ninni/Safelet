-- Add Fake Pending Requests for Testing
-- 
-- INSTRUCTIONS:
-- 1. Replace 'YOUR_PARENT_ID_HERE' with your actual parent user ID
-- 2. Replace 'CHILD_ID_1', 'CHILD_ID_2', etc. with your actual child user IDs
-- 3. Run this script in your Supabase SQL Editor
--
-- To find your user IDs:
-- SELECT id, name, email, role FROM users;

-- First, let's check if the requests table exists and create it if needed
CREATE TABLE IF NOT EXISTS public.requests (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    parent_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    child_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    amount NUMERIC NOT NULL CHECK (amount > 0),
    type TEXT NOT NULL,
    description TEXT,
    item TEXT, -- Alternative field name
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on requests table if not already enabled
ALTER TABLE public.requests ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for requests table if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'requests' AND policyname = 'Parents can view their requests'
    ) THEN
        CREATE POLICY "Parents can view their requests"
        ON public.requests
        FOR SELECT
        USING (auth.uid() = parent_id);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'requests' AND policyname = 'Children can view their requests'
    ) THEN
        CREATE POLICY "Children can view their requests"
        ON public.requests
        FOR SELECT
        USING (auth.uid() = child_id);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'requests' AND policyname = 'Children can create requests'
    ) THEN
        CREATE POLICY "Children can create requests"
        ON public.requests
        FOR INSERT
        WITH CHECK (auth.uid() = child_id);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_policies WHERE tablename = 'requests' AND policyname = 'Parents can update requests'
    ) THEN
        CREATE POLICY "Parents can update requests"
        ON public.requests
        FOR UPDATE
        USING (auth.uid() = parent_id);
    END IF;
END $$;

-- ============================================
-- INSERT FAKE PENDING REQUESTS
-- ============================================
-- Replace the placeholders below with your actual user IDs

-- Example: Get your parent and child IDs first
-- SELECT id, name, email, role FROM users WHERE role = 'parent';
-- SELECT id, name, email, role FROM users WHERE role = 'child';

-- Insert fake pending requests
-- Replace 'YOUR_PARENT_ID_HERE' with your parent user ID
-- Replace 'CHILD_ID_1', 'CHILD_ID_2', etc. with your child user IDs

-- Option 1: Insert with specific IDs (replace the UUIDs)
INSERT INTO public.requests (parent_id, child_id, amount, type, description, priority, status, created_at)
VALUES
    -- Request 1: High priority purchase
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1), -- Parent ID
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1), -- First child
        25.00,
        'Purchase',
        'Art supplies for school project',
        'high',
        'pending',
        NOW() - INTERVAL '2 hours'
    ),
    -- Request 2: Medium priority goal
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1),
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1),
        50.00,
        'Goal',
        'Save for new bike',
        'medium',
        'pending',
        NOW() - INTERVAL '4 hours'
    ),
    -- Request 3: Low priority allowance
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1),
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1),
        15.00,
        'Allowance',
        'Weekly allowance request',
        'low',
        'pending',
        NOW() - INTERVAL '1 day'
    ),
    -- Request 4: High priority purchase
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1),
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1),
        35.50,
        'Purchase',
        'School field trip fee',
        'high',
        'pending',
        NOW() - INTERVAL '30 minutes'
    ),
    -- Request 5: Medium priority goal
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1),
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1),
        75.00,
        'Goal',
        'Save for video game console',
        'medium',
        'pending',
        NOW() - INTERVAL '6 hours'
    ),
    -- Request 6: Low priority purchase
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1),
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1),
        12.00,
        'Purchase',
        'Lunch money for the week',
        'low',
        'pending',
        NOW() - INTERVAL '3 hours'
    ),
    -- Request 7: High priority purchase
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1),
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1),
        45.00,
        'Purchase',
        'Sports equipment for practice',
        'high',
        'pending',
        NOW() - INTERVAL '1 hour'
    ),
    -- Request 8: Medium priority goal
    (
        (SELECT id FROM users WHERE role = 'parent' LIMIT 1),
        (SELECT id FROM users WHERE role = 'child' AND parent_id IS NOT NULL LIMIT 1),
        100.00,
        'Goal',
        'Save for summer camp',
        'medium',
        'pending',
        NOW() - INTERVAL '12 hours'
    )
ON CONFLICT (id) DO NOTHING;

-- Verify the inserted data
SELECT 
    r.id,
    r.amount,
    r.type,
    r.description,
    r.priority,
    r.status,
    r.created_at,
    p.name as parent_name,
    c.name as child_name
FROM requests r
JOIN users p ON r.parent_id = p.id
JOIN users c ON r.child_id = c.id
WHERE r.status = 'pending'
ORDER BY r.created_at DESC;

-- If you want to delete all fake requests later, run:
-- DELETE FROM requests WHERE status = 'pending';





