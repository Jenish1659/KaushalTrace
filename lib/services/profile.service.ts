import { WorkerProfile } from '@/types/database';
import { supabase } from '@/lib/supabase/client';

export class ProfileService {
  // Real profile initialized with authentic baseline (starts with 0 / unverified)
  private static profile: WorkerProfile = {
    id: 'wp-primary',
    user_id: 'usr-1',
    display_name: 'Carpenter',
    occupation: 'Carpenter',
    introduction: '',
    general_location: '',
    preferred_language: 'en',
    contact_phone: '',
    experience_years: '0',
    is_verified: false,
    profile_visibility: true,
    contact_visibility: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  static async getProfile(): Promise<WorkerProfile> {
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        const { data, error } = await supabase.from('worker_profiles').select('*').limit(1).single();
        if (!error && data) return data as WorkerProfile;
      } catch {}
    }
    return { ...this.profile };
  }

  static async updateProfile(data: Partial<WorkerProfile>): Promise<WorkerProfile> {
    this.profile = {
      ...this.profile,
      ...data,
      updated_at: new Date().toISOString(),
    };
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('worker_profiles').upsert([this.profile]);
      } catch {}
    }
    return { ...this.profile };
  }
}
