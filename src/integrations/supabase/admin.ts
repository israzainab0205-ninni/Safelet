// Admin Supabase client with service role key
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://qumckfnbaxpyjhzmbaxq.supabase.co";
// You need to get your service role key from Supabase Dashboard > Settings > API
const SUPABASE_SERVICE_ROLE_KEY = "YOUR_SERVICE_ROLE_KEY_HERE";

// Create admin client with service role key (bypasses RLS)
export const supabaseAdmin = createClient<Database>(
  SUPABASE_URL, 
  SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);


