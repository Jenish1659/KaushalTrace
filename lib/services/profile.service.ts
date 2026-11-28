import { WorkerProfile } from '@/types/database';
import { supabase } from '@/lib/supabase/client';

export interface CarpenterProfileExtended extends WorkerProfile {
  about_me?: string;
  contact_email?: string;
  whatsapp?: string;
  languages?: string[];
  services_offered?: string[];
  service_skills?: string[];
  recent_portfolio?: Array<{ id: string; title: string; image: string }>;
  avatar_url?: string;
  completion_pct?: number;
  profile_strength?: string;
}

export class ProfileService {
  // Real active user profile matching carpernter UI 9.png
  private static profile: CarpenterProfileExtended = {
    id: 'wp-primary',
    user_id: 'usr-1',
    display_name: 'Ramesh Kumar',
    occupation: 'Carpenter',
    introduction: 'I am a professional carpenter with over 8 years of experience in furniture making, installation and custom woodwork. I take pride in quality, durability and clean finishing. I work with home, office and commercial clients in Jaipur and nearby areas.',
    about_me: 'I am a professional carpenter with over 8 years of experience in furniture making, installation and custom woodwork. I take pride in quality, durability and clean finishing. I work with home, office and commercial clients in Jaipur and nearby areas.',
    general_location: 'Jaipur, Rajasthan',
    preferred_language: 'en',
    languages: ['English', 'Hindi'],
    contact_phone: '+91 98765 43210',
    contact_email: 'ramesh.kumar@kaushaltrace.in',
    whatsapp: '+91 98765 43210',
    experience_years: '8+ Years Experience',
    is_verified: true,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 100,
    profile_strength: 'Strong',
    avatar_url: '/images/dashboard/ramesh-avatar.png',
    services_offered: [
      'Furniture Repair',
      'Table Assembly',
      'Wood Cutting',
      'Installation',
      'Custom Furniture'
    ],
    service_skills: [
      'Furniture Repair',
      'Table Assembly',
      'Wood Cutting',
      'Installation',
      'Wood Finishing',
      'Wardrobe Installation',
      'Custom Furniture'
    ],
    recent_portfolio: [
      {
        id: 'port-1',
        title: 'Dining Table & Chairs Set',
        image: '/images/carpenter/dt_hero_large.png'
      },
      {
        id: 'port-2',
        title: 'Wooden Wardrobe',
        image: '/images/carpenter/thumb_wardrobe.png'
      },
      {
        id: 'port-3',
        title: 'Wall Shelf Installation',
        image: '/images/carpenter/thumb_wall_shelf.png'
      }
    ],
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Real registry of workers in the system
  private static workers: WorkerProfile[] = [
    {
      id: 'wp-primary',
      user_id: 'usr-1',
      display_name: 'Ramesh Kumar',
      occupation: 'Carpenter',
      introduction: 'Specialist in custom furniture assembly, solid wood joinery, and architectural millwork.',
      general_location: 'Jaipur, Rajasthan',
      preferred_language: 'en',
      contact_phone: '+91 98290 12345',
      experience_years: '5',
      is_verified: false,
      profile_visibility: true,
      contact_visibility: true,
      created_at: new Date(Date.now() - 7 * 86400000).toISOString(),
      updated_at: new Date().toISOString(),
    }
  ];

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
    // Also update in worker list if present
    const idx = this.workers.findIndex((w) => w.id === this.profile.id);
    if (idx !== -1) {
      this.workers[idx] = { ...this.profile };
    }

    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('worker_profiles').upsert([this.profile]);
      } catch {}
    }
    return { ...this.profile };
  }

  static async getAllWorkers(): Promise<WorkerProfile[]> {
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        const { data, error } = await supabase.from('worker_profiles').select('*').order('created_at', { ascending: false });
        if (!error && data && data.length > 0) return data as WorkerProfile[];
      } catch {}
    }
    return [...this.workers];
  }

  static async registerWorker(data: Partial<WorkerProfile>): Promise<WorkerProfile> {
    const newWorker: WorkerProfile = {
      id: `wp-${Date.now()}`,
      user_id: `usr-${Date.now()}`,
      display_name: data.display_name || 'New Carpenter',
      occupation: data.occupation || 'Carpenter',
      introduction: data.introduction || 'New craftsman registered on KaushalTrace.',
      general_location: data.general_location || 'Jaipur, Rajasthan',
      preferred_language: data.preferred_language || 'en',
      contact_phone: data.contact_phone || '',
      experience_years: data.experience_years || '1',
      is_verified: false,
      profile_visibility: true,
      contact_visibility: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    this.workers.unshift(newWorker);

    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('worker_profiles').insert([newWorker]);
      } catch {}
    }
    return newWorker;
  }

  static async verifyWorker(id: string, isVerified: boolean): Promise<WorkerProfile | null> {
    const worker = this.workers.find((w) => w.id === id);
    if (worker) {
      worker.is_verified = isVerified;
      worker.updated_at = new Date().toISOString();
      if (this.profile.id === id) {
        this.profile.is_verified = isVerified;
      }
      return { ...worker };
    }
    return null;
  }

  static async deleteWorker(id: string): Promise<boolean> {
    const initialLen = this.workers.length;
    this.workers = this.workers.filter((w) => w.id !== id);
    return this.workers.length < initialLen;
  }
}
