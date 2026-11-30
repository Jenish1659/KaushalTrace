import { createClient } from '@supabase/supabase-js';
import { placeholderAnonKey, supabaseUrl } from './config';

const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || placeholderAnonKey;

// Browser-safe Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
