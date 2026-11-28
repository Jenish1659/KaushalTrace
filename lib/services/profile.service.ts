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

// 12 Authentic Real Carpenters (cleanly in the 10 - 15 range)
const INITIAL_CARPENTERS: CarpenterProfileExtended[] = [
  {
    id: 'wp-primary',
    user_id: 'usr-1',
    display_name: 'Ramesh Kumar',
    occupation: 'Master Carpenter',
    introduction: 'Professional master carpenter with over 8 years of experience in furniture making, installation and custom woodwork. I take pride in quality, durability and clean finishing.',
    about_me: 'I am a professional master carpenter with over 8 years of experience in furniture making, installation and custom woodwork. I take pride in quality, durability and clean finishing. I work with home, office and commercial clients in Jaipur and nearby areas.',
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
    recordsCount: 12,
    skillsCount: 6,
    profileViews: '385',
    joinedDate: 'Jan 10, 2024',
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
    created_at: '2024-01-10T09:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10447',
    user_id: 'usr-2',
    display_name: 'Imran Sheikh',
    occupation: 'Furniture Maker',
    introduction: 'Specialist in custom cabinetry, modular kitchens, and precision wall-mounted units.',
    about_me: 'Specialist in custom cabinetry, modular kitchens, and precision wall-mounted units in Bhopal.',
    general_location: 'Bhopal, Madhya Pradesh',
    preferred_language: 'hi',
    languages: ['Hindi', 'Urdu'],
    contact_phone: '+91 98230 45671',
    contact_email: 'imran.sheikh@kaushaltrace.in',
    whatsapp: '+91 98230 45671',
    experience_years: '6 Years',
    is_verified: true,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 95,
    profile_strength: 'Strong',
    avatar_url: '/images/admin/workers/imran_sheikh.png',
    recordsCount: 8,
    skillsCount: 5,
    profileViews: '290',
    joinedDate: 'Jan 15, 2024',
    services_offered: ['Cabinetry', 'Modular Kitchens', 'Floating Shelves'],
    service_skills: ['Furniture Making', 'Cabinetry', 'Installation'],
    recent_portfolio: [
      { id: 'p-imran-1', title: 'Modular Bookshelf', image: '/images/admin/ev_shelf_inst.png' }
    ],
    created_at: '2024-01-15T10:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10431',
    user_id: 'usr-3',
    display_name: 'Pooja Verma',
    occupation: 'Wood Designer',
    introduction: 'Contemporary wooden furniture design with precision joinery and glass integration.',
    about_me: 'Contemporary wooden furniture design with precision joinery and glass integration.',
    general_location: 'Jaipur, Rajasthan',
    preferred_language: 'hi',
    languages: ['Hindi'],
    contact_phone: '+91 98450 78912',
    contact_email: 'pooja.verma@kaushaltrace.in',
    whatsapp: '+91 98450 78912',
    experience_years: '5 Years',
    is_verified: false,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 90,
    profile_strength: 'Medium',
    avatar_url: '/images/admin/workers/pooja_verma.png',
    recordsCount: 6,
    skillsCount: 4,
    profileViews: '240',
    joinedDate: 'Jan 20, 2024',
    services_offered: ['Wood Design', 'Coffee Tables', 'Artisan Finishing'],
    service_skills: ['Wood Design', 'Joinery', 'Polishing'],
    created_at: '2024-01-20T11:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10422',
    user_id: 'usr-4',
    display_name: 'Suresh Patel',
    occupation: 'Wood Carving',
    introduction: 'Traditional floral relief wood carving, heritage temple arches, and solid teak entrance doors.',
    about_me: 'Traditional floral relief wood carving, heritage temple arches, and solid teak entrance doors.',
    general_location: 'Ahmedabad, Gujarat',
    preferred_language: 'gu',
    languages: ['Gujarati', 'Hindi'],
    contact_phone: '+91 97234 56789',
    contact_email: 'suresh.patel@kaushaltrace.in',
    whatsapp: '+91 97234 56789',
    experience_years: '12 Years',
    is_verified: true,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 100,
    profile_strength: 'Strong',
    avatar_url: '/images/admin/workers/suresh_patel.png',
    recordsCount: 10,
    skillsCount: 7,
    profileViews: '410',
    joinedDate: 'Feb 02, 2024',
    services_offered: ['Wood Carving', 'Floral Panels', 'Temple Arches'],
    service_skills: ['Carving', 'Relief Work', 'Restoration'],
    created_at: '2024-02-02T09:30:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10411',
    user_id: 'usr-5',
    display_name: 'Mahesh Kumar',
    occupation: 'Finishing Specialist',
    introduction: 'Industrial polyurethane sprays, hand-rubbed Danish oils, and wood stain color matching.',
    about_me: 'Industrial polyurethane sprays, hand-rubbed Danish oils, and wood stain color matching.',
    general_location: 'Patna, Bihar',
    preferred_language: 'hi',
    languages: ['Hindi'],
    contact_phone: '+91 94310 12345',
    contact_email: 'mahesh.kumar@kaushaltrace.in',
    whatsapp: '+91 94310 12345',
    experience_years: '7 Years',
    is_verified: true,
    profile_visibility: false,
    contact_visibility: false,
    completion_pct: 85,
    profile_strength: 'Medium',
    avatar_url: '/images/admin/workers/mahesh_kumar.png',
    recordsCount: 5,
    skillsCount: 3,
    profileViews: '175',
    joinedDate: 'Feb 05, 2024',
    services_offered: ['Wood Finishing', 'PU Coating', 'Staining'],
    service_skills: ['Finishing', 'Surface Prep', 'Spray Coating'],
    created_at: '2024-02-05T08:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10398',
    user_id: 'usr-6',
    display_name: 'Anita Devi',
    occupation: 'Joinery Specialist',
    introduction: 'Master of dovetail joinery, mortise and tenon structural work, and heirloom chest assembly.',
    about_me: 'Master of dovetail joinery, mortise and tenon structural work, and heirloom chest assembly.',
    general_location: 'Rohtak, Haryana',
    preferred_language: 'hi',
    languages: ['Hindi'],
    contact_phone: '+91 98120 67890',
    contact_email: 'anita.devi@kaushaltrace.in',
    whatsapp: '+91 98120 67890',
    experience_years: '8 Years',
    is_verified: true,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 95,
    profile_strength: 'Strong',
    avatar_url: '/images/admin/workers/anita_devi.png',
    recordsCount: 9,
    skillsCount: 6,
    profileViews: '320',
    joinedDate: 'Feb 08, 2024',
    services_offered: ['Joinery', 'Bed Frames', 'Dovetail Chests'],
    service_skills: ['Joinery', 'Mortise & Tenon', 'Wood Cutting'],
    created_at: '2024-02-08T10:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10391',
    user_id: 'usr-7',
    display_name: 'Rajesh Mehta',
    occupation: 'Installation Specialist',
    introduction: 'Commercial kitchen cabinetry mounting, French cleats, and Euro hardware alignments.',
    about_me: 'Commercial kitchen cabinetry mounting, French cleats, and Euro hardware alignments.',
    general_location: 'Pune, Maharashtra',
    preferred_language: 'mr',
    languages: ['Hindi', 'Marathi', 'Gujarati'],
    contact_phone: '+91 98220 34567',
    contact_email: 'rajesh.mehta@kaushaltrace.in',
    whatsapp: '+91 98220 34567',
    experience_years: '4 Years',
    is_verified: false,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 80,
    profile_strength: 'Medium',
    avatar_url: '/images/admin/workers/rajesh_mehta.png',
    recordsCount: 4,
    skillsCount: 3,
    profileViews: '195',
    joinedDate: 'Feb 12, 2024',
    services_offered: ['Site Installation', 'Cabinet Hanging', 'Hinge Tuning'],
    service_skills: ['Installation', 'Laser Leveling', 'Hardware Mounting'],
    created_at: '2024-02-12T14:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10384',
    user_id: 'usr-8',
    display_name: 'Vikash Singh',
    occupation: 'Precision Measurement',
    introduction: 'Laser site surveys, architectural shop drawings, and lumber cutting optimization.',
    about_me: 'Laser site surveys, architectural shop drawings, and lumber cutting optimization.',
    general_location: 'Amritsar, Punjab',
    preferred_language: 'pa',
    languages: ['Punjabi', 'Hindi'],
    contact_phone: '+91 98720 45678',
    contact_email: 'vikash.singh@kaushaltrace.in',
    whatsapp: '+91 98720 45678',
    experience_years: '5 Years',
    is_verified: false,
    profile_visibility: false,
    contact_visibility: false,
    completion_pct: 75,
    profile_strength: 'Developing',
    avatar_url: '/images/admin/workers/vikash_singh.png',
    recordsCount: 3,
    skillsCount: 2,
    profileViews: '160',
    joinedDate: 'Feb 18, 2024',
    services_offered: ['Site Measurement', 'Material Estimation'],
    service_skills: ['Measurement', 'Layout Marking'],
    created_at: '2024-02-18T11:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10376',
    user_id: 'usr-9',
    display_name: 'Arjun Das',
    occupation: 'Antique Restoration',
    introduction: 'Conservation and restoration of antique teak, rosewood, and sheesham furniture.',
    about_me: 'Conservation and restoration of antique teak, rosewood, and sheesham furniture with traditional hide glues and shellac.',
    general_location: 'Kolkata, West Bengal',
    preferred_language: 'bn',
    languages: ['Bengali', 'Hindi'],
    contact_phone: '+91 98300 12345',
    contact_email: 'arjun.das@kaushaltrace.in',
    whatsapp: '+91 98300 12345',
    experience_years: '10 Years',
    is_verified: true,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 95,
    profile_strength: 'Strong',
    avatar_url: '/images/admin/workers/arjun_das.png',
    recordsCount: 7,
    skillsCount: 5,
    profileViews: '260',
    joinedDate: 'Feb 21, 2024',
    services_offered: ['Restoration', 'French Polish', 'Veneer Repair'],
    service_skills: ['Restoration', 'French Polish', 'Veneer Matching'],
    created_at: '2024-02-21T09:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10428',
    user_id: 'usr-10',
    display_name: 'Sandeep Rawat',
    occupation: 'Relief Carver',
    introduction: 'Decorative pine and walnut panel carving for premium bespoke residential projects.',
    about_me: 'Decorative pine and walnut panel carving for premium bespoke residential projects.',
    general_location: 'Dehradun, Uttarakhand',
    preferred_language: 'hi',
    languages: ['Hindi'],
    contact_phone: '+91 98970 89012',
    contact_email: 'sandeep.rawat@kaushaltrace.in',
    whatsapp: '+91 98970 89012',
    experience_years: '9 Years',
    is_verified: false,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 88,
    profile_strength: 'Medium',
    avatar_url: '/images/admin/workers/suresh_patel.png',
    recordsCount: 6,
    skillsCount: 4,
    profileViews: '210',
    joinedDate: 'Feb 25, 2024',
    services_offered: ['Wood Carving', 'Custom Mantels'],
    service_skills: ['Carving', 'Detail Sanding'],
    created_at: '2024-02-25T13:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10420',
    user_id: 'usr-11',
    display_name: 'Neha Joshi',
    occupation: 'Polyurethane Finisher',
    introduction: 'Precision spray booth operator specializing in zero-dust high gloss lacquer and satin coats.',
    about_me: 'Precision spray booth operator specializing in zero-dust high gloss lacquer and satin coats.',
    general_location: 'Pune, Maharashtra',
    preferred_language: 'mr',
    languages: ['Marathi', 'Hindi'],
    contact_phone: '+91 98231 99887',
    contact_email: 'neha.joshi@kaushaltrace.in',
    whatsapp: '+91 98231 99887',
    experience_years: '6 Years',
    is_verified: true,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 92,
    profile_strength: 'Strong',
    avatar_url: '/images/admin/workers/anita_devi.png',
    recordsCount: 4,
    skillsCount: 3,
    profileViews: '185',
    joinedDate: 'Mar 01, 2024',
    services_offered: ['PU Coating', 'Lacquer Spray'],
    service_skills: ['Finishing', 'Polishing'],
    created_at: '2024-03-01T10:00:00Z',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'WR-10418',
    user_id: 'usr-12',
    display_name: 'Arun Patil',
    occupation: 'Traditional Joiner',
    introduction: 'Hand-cut mortise and tenon timber structures, post and beam gazebos, and teak thresholds.',
    about_me: 'Hand-cut mortise and tenon timber structures, post and beam gazebos, and teak thresholds.',
    general_location: 'Nagpur, Maharashtra',
    preferred_language: 'mr',
    languages: ['Marathi', 'Hindi'],
    contact_phone: '+91 97650 11223',
    contact_email: 'arun.patil@kaushaltrace.in',
    whatsapp: '+91 97650 11223',
    experience_years: '5 Years',
    is_verified: false,
    profile_visibility: true,
    contact_visibility: true,
    completion_pct: 82,
    profile_strength: 'Medium',
    avatar_url: '/images/admin/workers/rajesh_mehta.png',
    recordsCount: 3,
    skillsCount: 3,
    profileViews: '140',
    joinedDate: 'Mar 05, 2024',
    services_offered: ['Traditional Joinery', 'Timber Framing'],
    service_skills: ['Joinery', 'Wood Cutting'],
    created_at: '2024-03-05T12:00:00Z',
    updated_at: new Date().toISOString(),
  },
];

// Initialize global store if not already present or out of sync
if (!global.__SHARED_CARPENTERS__ || global.__SHARED_CARPENTERS__.length !== 12 || global.__SHARED_CARPENTERS__[0].profileViews?.includes('K')) {
  global.__SHARED_CARPENTERS__ = INITIAL_CARPENTERS;
}

export class ProfileService {
  static getWorkersStore(): CarpenterProfileExtended[] {
    if (!global.__SHARED_CARPENTERS__) {
      global.__SHARED_CARPENTERS__ = INITIAL_CARPENTERS;
    }
    return global.__SHARED_CARPENTERS__;
  }

  static async getProfile(): Promise<CarpenterProfileExtended> {
    const store = this.getWorkersStore();
    return { ...store[0] };
  }

  static async updateProfile(data: Partial<CarpenterProfileExtended>): Promise<CarpenterProfileExtended> {
    const store = this.getWorkersStore();
    store[0] = {
      ...store[0],
      ...data,
      updated_at: new Date().toISOString(),
    };

    // Synchronize updates immediately with Admin store
    if (global.__ADMIN_STORE__) {
      const adminWorker = global.__ADMIN_STORE__.workers.find((w) => w.id === 'WR-10459' || w.id === 'wp-primary');
      if (adminWorker) {
        if (data.display_name) adminWorker.name = data.display_name;
        if (data.occupation) adminWorker.occupation = data.occupation;
        if (data.general_location) adminWorker.location = data.general_location;
        if (data.avatar_url) adminWorker.avatar = data.avatar_url;
        if (data.is_verified !== undefined) adminWorker.verificationStatus = data.is_verified ? 'Verified' : 'Under Review';
        if (data.profile_visibility !== undefined) adminWorker.profileStatus = data.profile_visibility ? 'Public' : 'Private';
      }
    }

    return { ...store[0] };
  }

  static async getAllWorkers(): Promise<CarpenterProfileExtended[]> {
    return [...this.getWorkersStore()];
  }

  static async registerWorker(data: Partial<CarpenterProfileExtended>): Promise<CarpenterProfileExtended> {
    const store = this.getWorkersStore();
    const newWorker: CarpenterProfileExtended = {
      id: `WR-${Math.floor(10000 + Math.random() * 90000)}`,
      user_id: `usr-${Date.now()}`,
      display_name: data.display_name || 'New Carpenter',
      occupation: data.occupation || 'Carpenter',
      introduction: data.introduction || 'Craftsman on KaushalTrace.',
      about_me: data.about_me || data.introduction || 'Craftsman on KaushalTrace.',
      general_location: data.general_location || 'Jaipur, Rajasthan',
      preferred_language: data.preferred_language || 'hi',
      contact_phone: data.contact_phone || '',
      experience_years: data.experience_years || '1 Year',
      is_verified: false,
      profile_visibility: true,
      contact_visibility: true,
      completion_pct: 75,
      profile_strength: 'Developing',
      avatar_url: data.avatar_url || '/images/dashboard/ramesh-avatar.png',
      recordsCount: 0,
      skillsCount: 1,
      profileViews: '0',
      joinedDate: 'Recent',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    store.unshift(newWorker);

    // Synchronize new registered carpenter with Admin store
    if (global.__ADMIN_STORE__) {
      global.__ADMIN_STORE__.workers.unshift({
        id: newWorker.id,
        workerId: newWorker.id,
        name: newWorker.display_name,
        avatar: newWorker.avatar_url || '/images/dashboard/ramesh-avatar.png',
        language: newWorker.preferred_language === 'hi' ? 'Hindi' : 'English',
        occupation: newWorker.occupation,
        joinedDate: 'Just now',
        recordsCount: 0,
        profileStatus: 'Public',
        verificationStatus: 'Under Review',
        location: newWorker.general_location || 'Rajasthan',
        skillsCount: 1,
        profileViews: '0',
        recentActivity: [
          { id: `act-${Date.now()}`, title: 'Created profile on KaushalTrace', date: 'Just now', type: 'profile' }
        ],
      });
    }

    return newWorker;
  }

  static async verifyWorker(id: string, isVerified: boolean): Promise<CarpenterProfileExtended | null> {
    const store = this.getWorkersStore();
    const worker = store.find((w) => w.id === id || (id === 'wp-primary' && w.id === store[0].id));
    if (worker) {
      worker.is_verified = isVerified;
      worker.updated_at = new Date().toISOString();

      if (global.__ADMIN_STORE__) {
        const adminWorker = global.__ADMIN_STORE__.workers.find((w) => w.id === id || (id === 'wp-primary' && w.id === 'WR-10459'));
        if (adminWorker) {
          adminWorker.verificationStatus = isVerified ? 'Verified' : 'Under Review';
        }
      }

      return { ...worker };
    }
    return null;
  }

  static async updateWorkerDetails(id: string, updates: Partial<CarpenterProfileExtended>): Promise<CarpenterProfileExtended | null> {
    const store = this.getWorkersStore();
    const idx = store.findIndex((w) => w.id === id || (id === 'wp-primary' && w.id === store[0].id));
    if (idx !== -1) {
      store[idx] = {
        ...store[idx],
        ...updates,
        updated_at: new Date().toISOString(),
      };

      if (global.__ADMIN_STORE__) {
        const adminWorker = global.__ADMIN_STORE__.workers.find((w) => w.id === id || (id === 'wp-primary' && w.id === 'WR-10459'));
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
    const store = this.getWorkersStore();
    const initialLen = store.length;
    global.__SHARED_CARPENTERS__ = store.filter((w) => w.id !== id && w.id !== 'wp-primary');
    return (global.__SHARED_CARPENTERS__?.length ?? 0) < initialLen;
  }
}
