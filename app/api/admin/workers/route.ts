import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function GET() {
  let workers: any[] = [];
  if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
    try {
      const { data, error } = await supabaseAdmin.from('worker_profiles').select('*');
      if (!error && data) workers = data;
    } catch {}
  }
  return NextResponse.json({ success: true, data: workers });
}
