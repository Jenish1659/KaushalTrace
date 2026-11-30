export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://pufokhylcmvnfkmsywcl.supabase.co';
export const placeholderAnonKey = 'public-anon-key-placeholder';

export function hasSupabaseAnonKey() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(key && key !== placeholderAnonKey);
}
