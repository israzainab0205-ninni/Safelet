-- Create enums
CREATE TYPE public.user_role AS ENUM ('parent', 'child');
CREATE TYPE public.allowance_frequency AS ENUM ('weekly', 'monthly', 'one_time');
CREATE TYPE public.allowance_status AS ENUM ('active', 'paused');
CREATE TYPE public.transaction_type AS ENUM ('allowance', 'peer_transfer', 'goal_reward');
CREATE TYPE public.goal_status AS ENUM ('in_progress', 'completed');

-- Create users table
CREATE TABLE public.users (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role user_role NOT NULL DEFAULT 'parent',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create allowances table
CREATE TABLE public.allowances (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    parent_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    child_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    amount NUMERIC NOT NULL CHECK (amount > 0),
    frequency allowance_frequency NOT NULL,
    status allowance_status NOT NULL DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create transactions table
CREATE TABLE public.transactions (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    from_user UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    to_user UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    amount NUMERIC NOT NULL CHECK (amount > 0),
    type transaction_type NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create savings_goals table
CREATE TABLE public.savings_goals (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    child_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    goal_name TEXT NOT NULL,
    target_amount NUMERIC NOT NULL CHECK (target_amount > 0),
    saved_amount NUMERIC NOT NULL DEFAULT 0 CHECK (saved_amount >= 0),
    status goal_status NOT NULL DEFAULT 'in_progress',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.allowances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.savings_goals ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile" 
ON public.users 
FOR SELECT 
USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
ON public.users 
FOR UPDATE 
USING (auth.uid() = id);

-- RLS Policies for allowances table
CREATE POLICY "Parents can view allowances they created" 
ON public.allowances 
FOR SELECT 
USING (auth.uid() = parent_id);

CREATE POLICY "Children can view their allowances" 
ON public.allowances 
FOR SELECT 
USING (auth.uid() = child_id);

CREATE POLICY "Parents can create allowances" 
ON public.allowances 
FOR INSERT 
WITH CHECK (auth.uid() = parent_id);

CREATE POLICY "Parents can update their allowances" 
ON public.allowances 
FOR UPDATE 
USING (auth.uid() = parent_id);

-- RLS Policies for transactions table
CREATE POLICY "Users can view transactions they're involved in" 
ON public.transactions 
FOR SELECT 
USING (auth.uid() = from_user OR auth.uid() = to_user);

CREATE POLICY "Users can create transactions from their account" 
ON public.transactions 
FOR INSERT 
WITH CHECK (auth.uid() = from_user);

-- RLS Policies for savings_goals table
CREATE POLICY "Children can view their own goals" 
ON public.savings_goals 
FOR SELECT 
USING (auth.uid() = child_id);

CREATE POLICY "Children can create their own goals" 
ON public.savings_goals 
FOR INSERT 
WITH CHECK (auth.uid() = child_id);

CREATE POLICY "Children can update their own goals" 
ON public.savings_goals 
FOR UPDATE 
USING (auth.uid() = child_id);

-- Add indexes for better performance
CREATE INDEX idx_allowances_parent_id ON public.allowances(parent_id);
CREATE INDEX idx_allowances_child_id ON public.allowances(child_id);
CREATE INDEX idx_transactions_from_user ON public.transactions(from_user);
CREATE INDEX idx_transactions_to_user ON public.transactions(to_user);
CREATE INDEX idx_savings_goals_child_id ON public.savings_goals(child_id);