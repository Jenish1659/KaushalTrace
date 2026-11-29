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
  recordsCount?: number;
  skillsCount?: number;
  profileViews?: string;
  joinedDate?: string;
}

// Global Shared Store for Two-Way Sync between Carpenter Dashboard and Admin Panel
declare global {
  var __SHARED_CARPENTERS__: CarpenterProfileExtended[] | undefined;
}

// Zero-data clean slate baseline (starts at 0)
const INITIAL_CARPENTERS: CarpenterProfileExtended[] = [];

if (!global.__SHARED_CARPENTERS__) {
  global.__SHARED_CARPENTERS__ = INITIAL_CARPENTERS;
} else if (global.__SHARED_CARPENTERS__.length > 0 && global.__SHARED_CARPENTERS__[0]?.id === 'wp-primary') {
  // Clear any legacy mock accounts
  global.__SHARED_CARPENTERS__ = [];
}

export class ProfileService {
  static getWorkersStore(): CarpenterProfileExtended[] {
    if (!global.__SHARED_CARPENTERS__) {
      global.__SHARED_CARPENTERS__ = [];
    }
    return global.__SHARED_CARPENTERS__;
  }

  static async getProfile(artisanId?: string): Promise<CarpenterProfileExtended> {
    const store = this.getWorkersStore();
    const { AuthService } = require('./auth.service');
    const targetId = artisanId?.trim() || AuthService.getCurrentUser()?.artisanId;

    if (targetId) {
      const existing = store.find((w) => w.id === targetId || w.user_id === targetId);
      if (existing) return { ...existing };

      const acc = AuthService.getAccountById(targetId);
      if (acc) {
        const newWorker: CarpenterProfileExtended = {
          id: acc.artisanId,
          user_id: acc.id,
          display_name: acc.fullName,
          occupation: acc.occupation,
          introduction: `Specializing in ${acc.occupation}. Log your daily projects to build your verified skill profile.`,
          about_me: acc.bio,
          general_location: acc.location,
          preferred_language: 'hi',
          languages: ['Hindi', 'English'],
          contact_phone: acc.phone,
          contact_email: acc.email,
          whatsapp: acc.phone,
          experience_years: acc.experience,
          is_verified: acc.isVerified,
          profile_visibility: true,
          contact_visibility: true,
          completion_pct: 75,
          profile_strength: acc.isVerified ? 'Verified' : 'Under Review',
          avatar_url: acc.avatarUrl,
          recordsCount: 0,
          skillsCount: acc.skills?.length || 0,
          profileViews: '0',
          joinedDate: 'Today',
          services_offered: acc.skills || [],
          service_skills: acc.skills || [],
          recent_portfolio: [],
          created_at: acc.createdAt,
          updated_at: new Date().toISOString(),
        };
        store.push(newWorker);
        return { ...newWorker };
      }
    }

    if (store.length > 0) {
      return { ...store[0] };
    }

    return {
      id: 'wp-new',
      user_id: 'usr-new',
      display_name: 'Artisan Craftsman',
      occupation: 'Carpenter',
      introduction: 'Log your daily projects to build your verified skill profile.',
      about_me: 'Craftsman on KaushalTrace.',
      general_location: 'India',
      preferred_language: 'hi',
      languages: ['Hindi', 'English'],
      contact_phone: '',
      contact_email: '',
      whatsapp: '',
      experience_years: '0 Years Experience',
      is_verified: false,
      profile_visibility: true,
      contact_visibility: true,
      completion_pct: 50,
      profile_strength: 'New',
      avatar_url: 'https://api.dicebear.com/7.x/initials/svg?seed=Artisan',
      recordsCount: 0,
      skillsCount: 0,
      profileViews: '0',
      joinedDate: 'Today',
      services_offered: [],
      service_skills: [],
      recent_portfolio: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }

  static async updateProfile(data: Partial<CarpenterProfileExtended>, artisanId?: string): Promise<CarpenterProfileExtended> {
    const store = this.getWorkersStore();
    const { AuthService } = require('./auth.service');
    const targetId = artisanId?.trim() || data.id || AuthService.getCurrentUser()?.artisanId;

    let targetIdx = -1;
    if (targetId) {
      targetIdx = store.findIndex((w) => w.id === targetId || w.user_id === targetId);
    }

    if (targetIdx !== -1) {
      store[targetIdx] = {
        ...store[targetIdx],
        ...data,
        updated_at: new Date().toISOString(),
      };
      return { ...store[targetIdx] };
    }

    if (store.length === 0) {
      const defaultProf = await this.getProfile(targetId);
      const created = { ...defaultProf, ...data };
      store.push(created);
      return { ...created };
    }

    store[0] = {
      ...store[0],
      ...data,
      updated_at: new Date().toISOString(),
    };
    return { ...store[0] };
  }

  static async getAllWorkers(): Promise<CarpenterProfileExtended[]> {
    return [...this.getWorkersStore()];
  }

  static async registerWorker(data: Partial<CarpenterProfileExtended> & { fullName?: string; phone?: string; email?: string; skills?: string[] }): Promise<CarpenterProfileExtended> {
    const store = this.getWorkersStore();
    const rawSkills = data.service_skills || data.skills;
    const claimedSkills = Array.isArray(rawSkills) ? rawSkills : [];

    const displayName = data.display_name || data.fullName || 'New Artisan';
    const phone = data.contact_phone || data.phone || '';
    const email = data.contact_email || data.email || '';
    const loc = data.general_location
      ? data.general_location
      : ((data as any).city ? `${(data as any).city}, ${(data as any).state || 'India'}` : 'India');

    const newWorker: CarpenterProfileExtended = {
      id: data.id || `WR-${Math.floor(10000 + Math.random() * 90000)}`,
      user_id: data.user_id || `usr-${Date.now()}`,
      display_name: displayName,
      occupation: data.occupation || 'Carpenter',
      introduction: data.introduction || (data as any).bio || `Artisan craftsman registered on KaushalTrace. Specializing in ${claimedSkills.join(', ')}.`,
      about_me: data.about_me || data.introduction || (data as any).bio || 'Craftsman on KaushalTrace.',
      general_location: loc,
      preferred_language: data.preferred_language || 'hi',
      contact_phone: phone,
      whatsapp: data.whatsapp || phone,
      contact_email: email,
      experience_years: data.experience_years || '3 Years',
      is_verified: false,
      profile_visibility: true,
      contact_visibility: true,
      completion_pct: 85,
      profile_strength: 'Under Review',
      avatar_url: data.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.display_name || 'Artisan')}`,
      recordsCount: 0,
      skillsCount: claimedSkills.length,
      profileViews: '0',
      joinedDate: 'Just now',
      services_offered: claimedSkills,
      service_skills: claimedSkills,
      recent_portfolio: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    store.unshift(newWorker);

    // Synchronize new registered carpenter with Admin store
    try {
      const { AdminService } = await import('./admin.service');
      AdminService.workers.unshift({
        id: newWorker.id,
        workerId: newWorker.id,
        name: newWorker.display_name,
        avatar: newWorker.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(newWorker.display_name)}`,
        language: newWorker.preferred_language === 'hi' ? 'Hindi' : 'English',
        occupation: newWorker.occupation,
        joinedDate: 'Just now',
        recordsCount: 0,
        profileStatus: 'Public',
        verificationStatus: 'Under Review',
        location: newWorker.general_location || 'Rajasthan',
        skillsCount: claimedSkills.length,
        profileViews: '0',
        recentActivity: [
          { id: `act-${Date.now()}`, title: 'Registered account and submitted craft skills', date: 'Just now', type: 'profile' }
        ],
      });

      // Worker is added to Admin store. Verification Request ticket will be created via AdminService.createVerificationRequest()
    } catch (e) {
      console.error('Failed to sync registered worker with AdminService:', e);
    }

    return newWorker;
  }

  static async verifyWorker(id: string, isVerified: boolean): Promise<CarpenterProfileExtended | null> {
    const store = this.getWorkersStore();
    const worker = store.find((w) => w.id === id || w.user_id === id || (id === 'wp-primary' && w.id === store[0]?.id)) || store[0];
    if (worker) {
      worker.is_verified = isVerified;
      worker.profile_strength = isVerified ? 'Verified Craftsman' : 'Under Review';
      worker.updated_at = new Date().toISOString();

      if (global.__ADMIN_STORE__) {
        const adminWorker = global.__ADMIN_STORE__.workers.find((w) => w.id === id);
        if (adminWorker) {
          adminWorker.verificationStatus = isVerified ? 'Verified' : 'Under Review';
        }
        const vReq = global.__ADMIN_STORE__.verificationRequests.find((v) => v.workerId === id || v.recordId === id);
        if (vReq) {
          vReq.status = isVerified ? 'Approved' : 'Rejected';
          vReq.reviewed_at = new Date().toISOString();
        }
      }

      return { ...worker };
    }
    return null;
  }

  static async updateWorkerDetails(id: string, updates: Partial<CarpenterProfileExtended>): Promise<CarpenterProfileExtended | null> {
    const store = this.getWorkersStore();
    const idx = store.findIndex((w) => w.id === id || (id === 'wp-primary' && w.id === store[0]?.id));
    if (idx !== -1) {
      store[idx] = {
        ...store[idx],
        ...updates,
        updated_at: new Date().toISOString(),
      };

      if (global.__ADMIN_STORE__) {
        const adminWorker = global.__ADMIN_STORE__.workers.find((w) => w.id === id);
        if (adminWorker) {
          if (updates.display_name) adminWorker.name = updates.display_name;
          if (updates.occupation) adminWorker.occupation = updates.occupation;
          if (updates.general_location) adminWorker.location = updates.general_location;
          if (updates.avatar_url) adminWorker.avatar = updates.avatar_url;
          if (updates.is_verified !== undefined) adminWorker.verificationStatus = updates.is_verified ? 'Verified' : 'Under Review';
          if (updates.profile_visibility !== undefined) adminWorker.profileStatus = updates.profile_visibility ? 'Public' : 'Private';
        }
      }

      return { ...store[idx] };
    }
    return null;
  }

  static async deleteWorker(id: string): Promise<boolean> {
    if (!id) return false;
    const cleanId = id.trim().toLowerCase();
    const store = this.getWorkersStore();
    const initialLen = store.length;
    global.__SHARED_CARPENTERS__ = store.filter(
      (w) =>
        w.id?.toLowerCase() !== cleanId &&
        w.user_id?.toLowerCase() !== cleanId &&
        w.contact_email?.toLowerCase() !== cleanId
    );
    if (global.__ADMIN_STORE__) {
      global.__ADMIN_STORE__.workers = global.__ADMIN_STORE__.workers.filter(
        (w) => w.id?.toLowerCase() !== cleanId && w.workerId?.toLowerCase() !== cleanId
      );
    }
    return (global.__SHARED_CARPENTERS__?.length ?? 0) < initialLen;
  }
}
