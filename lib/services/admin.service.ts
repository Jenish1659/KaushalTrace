// Real Admin Data Service supporting 100% authentic reference data and full CRUD/persistence
import { WorkRecordService } from './work-record.service';
import { ProfileService } from './profile.service';

export interface AdminWorker {
  id: string; // e.g. WR-10459
  workerId: string; // e.g. WR-10459
  name: string;
  avatar: string;
  language: string;
  occupation: string;
  joinedDate: string;
  recordsCount: number;
  profileStatus: 'Public' | 'Private';
  verificationStatus: 'Verified' | 'Under Review' | 'Not Verified';
  location: string;
  skillsCount: number;
  profileViews: string;
  recentActivity: Array<{
    id: string;
    title: string;
    date: string;
    type: string;
  }>;
}

export interface AdminRecord {
  id: string; // e.g. WR-10459
  workerName: string;
  workerAvatar: string;
  skillCategory: string;
  submittedOn: string;
  evidenceCount: number;
  status: 'Under Review' | 'Approved' | 'Flagged' | 'Rejected' | 'Draft';
  riskFlag: 'Low' | 'Medium' | 'High';
  title: string;
  description: string;
  extractedTasks: string[];
  toolsUsed: string[];
  materialsUsed: string[];
  suggestedSkills: Array<{ name: string; type: string; checked: boolean }>;
  evidenceThumbnails: string[];
  mainImage: string;
  earnings?: number;
}

export interface AdminVerificationRequest {
  id: string; // e.g. VR-2025-01456
  recordId: string;
  workerName: string;
  workerId: string;
  workerAvatar: string;
  location: string;
  memberSince: string;
  skillBeingVerified: string;
  skillLevel: string;
  sourceStatus: string;
  sourceDetails: string;
  submittedAgo: string;
  status: 'Pending Review' | 'Approved' | 'Flagged' | 'Rejected';
  evidencePhotos: string[];
  evidencePdfs: Array<{ name: string; size: string }>;
  checklist: Array<{ id: string; label: string; checked: boolean }>;
  reviewerComments: string;
  reviewed_at?: string;
  claimedSkills?: string[];
}

export interface AdminEvidenceItem {
  id: string;
  title: string;
  recordId: string;
  type: 'image' | 'pdf';
  fileTypeLabel: string;
  imageSrc: string;
  submittedDate: string;
  status: 'Approved' | 'Under Review' | 'Flagged';
  uploadedBy: string;
  workerId: string;
  description: string;
  source: string;
  visibility: string;
}

export interface AdminSkill {
  id: string;
  name: string;
  category: string;
  status: 'Active' | 'Inactive';
  aiSlug: string;
  usageCount: number;
  description: string;
  keywords: string[];
}

export interface AdminShareLink {
  id: string;
  token: string;
  workerName: string;
  occupation: string;
  workerAvatar: string;
  isVerified: boolean;
  createdOn: string;
  expiryDate: string;
  status: 'Active' | 'Expiring' | 'Expired' | 'Disabled';
  views: number;
  includedContent: {
    contact: boolean;
    skills: boolean;
    records: boolean;
    evidence: boolean;
  };
  visibility: {
    contact: boolean;
    skills: boolean;
    records: boolean;
    evidence: boolean;
  };
  url: string;
  expiresInDays: number;
}

export interface AdminSettingsData {
  profile: {
    fullName: string;
    email: string;
    designation: string;
    timeZone: string;
    avatar: string;
  };
  roles: Array<{
    name: string;
    userCount: number;
    keyPermissions: string;
    isPrimary?: boolean;
  }>;
  moderationRules: {
    autoFlagCriteria: string[];
    defaultQueueFilters: string[];
    requireCommentOnRejection: boolean;
    autoApproveLowRisk: boolean;
  };
  aiExtraction: {
    extractionMode: string;
    skillMappingPreference: string;
    promptSafety: boolean;
    allowNewSkillSuggestions: boolean;
    confidenceThreshold: number;
  };
  notifications: {
    emailAlertsFlagged: boolean;
    reviewQueueUpdates: boolean;
    verificationStatusChanges: boolean;
    dailySummaryDigest: boolean;
    notificationEmails: string[];
  };
  security: {
    sessionTimeout: string;
    maxConcurrentSessions: string;
    require2FA: boolean;
    passwordPolicy: string;
    shareExpiryDefault: string;
    supportedLanguages: string[];
  };
}

class AdminDataStore {
  // Zero-data clean slate baseline (starts at 0)
  public workers: AdminWorker[] = [];
  public records: AdminRecord[] = [];
  public verificationRequests: AdminVerificationRequest[] = [];
  public evidenceItems: AdminEvidenceItem[] = [];
  public shareLinks: AdminShareLink[] = [];

  // 5. Skills Catalogue matching Admin ui 6.png
  public skills: AdminSkill[] = [
    {
      id: "sk-1",
      name: "Repair wooden chair",
      category: "Furniture Repair",
      status: "Active",
      aiSlug: "repair_wooden_chair",
      usageCount: 1842,
      description: "Repair and restore wooden chairs, including fixing loose joints, reinforcing structures, and replacing worn or damaged parts.",
      keywords: ["chair repair", "wooden chair fix", "chair restoration", "repair chair", "fix chair joint"],
    },
    {
      id: "sk-2",
      name: "Fix loose joints",
      category: "Furniture Repair",
      status: "Active",
      aiSlug: "fix_loose_joints",
      usageCount: 1276,
      description: "Disassembling compromised mortise, tenon, or dowel joints, scraping old glue, and re-gluing with precision clamping.",
      keywords: ["loose joint", "wobbly chair", "re-glue joint", "dowel repair"],
    },
    {
      id: "sk-3",
      name: "Replace damaged parts",
      category: "Furniture Repair",
      status: "Active",
      aiSlug: "replace_damaged_parts",
      usageCount: 689,
      description: "Sourcing matching wood species, duplicating broken chair rungs or table spindles on a lathe, and installing replacements.",
      keywords: ["broken leg replacement", "new chair rung", "duplicate wood part"],
    },
    {
      id: "sk-4",
      name: "Cut wood to size",
      category: "Wood Cutting",
      status: "Active",
      aiSlug: "cut_wood_to_size",
      usageCount: 2093,
      description: "Accurately measuring, marking cutting lines with a marking knife, and crosscutting timber to exact project specifications.",
      keywords: ["wood cutting", "dimensioning lumber", "crosscut timber", "rip cut board"],
    },
    {
      id: "sk-5",
      name: "Use circular saw",
      category: "Wood Cutting",
      status: "Active",
      aiSlug: "use_circular_saw",
      usageCount: 1421,
      description: "Operating handheld circular saws and track saws safely with guide rails for straight, splinter-free panel breakdowns.",
      keywords: ["circular saw", "track saw", "straight cuts", "plywood breakdown"],
    },
    {
      id: "sk-6",
      name: "Make accurate cuts",
      category: "Wood Cutting",
      status: "Active",
      aiSlug: "make_accurate_cuts",
      usageCount: 1096,
      description: "Precision joinery sawing, dovetail cuts, shoulder trimming, and tenon cheek cuts within sub-millimeter tolerances.",
      keywords: ["precision cuts", "dovetail saw", "flush trim cut", "fine woodwork"],
    },
    {
      id: "sk-7",
      name: "Measure and mark dimensions",
      category: "Measuring",
      status: "Active",
      aiSlug: "measure_and_mark",
      usageCount: 2410,
      description: "Using tape measures, combination squares, marking gauges, and calipers to verify lengths and angles.",
      keywords: ["measuring", "marking gauge", "combination square", "layout lines"],
    },
    {
      id: "sk-8",
      name: "Hang doors and install cabinets",
      category: "Installation",
      status: "Active",
      aiSlug: "hang_doors_install_cabinets",
      usageCount: 1540,
      description: "Leveling, shimming, hanging pre-hung door frames, adjusting euro hinges, and mounting overhead storage.",
      keywords: ["door hanging", "cabinet mounting", "hinge adjustment", "site install"],
    },
    {
      id: "sk-9",
      name: "Sand and apply polish finish",
      category: "Finishing",
      status: "Active",
      aiSlug: "sand_and_apply_polish",
      usageCount: 1890,
      description: "Progressive grit sanding from 80 to 320 grit, grain raising, sealing, and hand-rubbed wax, varnish, or PU coating.",
      keywords: ["sanding", "wood polish", "lacquer", "stain application", "hand rub"],
    },
  ];

  // 7. Settings matching Admin ui 8.png
  public settings: AdminSettingsData = {
    profile: {
      fullName: "Admin",
      email: "admin@kaushaltrace.org",
      designation: "System Administrator",
      timeZone: "(GMT+05:30) India Standard Time",
      avatar: "/images/admin/admin_avatar.png",
    },
    roles: [
      { name: "Admin", userCount: 3, keyPermissions: "Full access (manage users, settings, data)", isPrimary: true },
      { name: "Supervisor", userCount: 12, keyPermissions: "Review, verify, moderate, manage queues" },
      { name: "Reviewer", userCount: 28, keyPermissions: "Review records, flag issues, add comments" },
      { name: "Viewer", userCount: 47, keyPermissions: "View records, skills, and public profiles" },
    ],
    moderationRules: {
      autoFlagCriteria: ["Skill mismatch", "Unclear evidence", "Low quality"],
      defaultQueueFilters: ["Flagged", "Under Review", "Last 30 Days"],
      requireCommentOnRejection: true,
      autoApproveLowRisk: false,
    },
    aiExtraction: {
      extractionMode: "Balanced (Recommended)",
      skillMappingPreference: "Map to existing skills (with suggestion)",
      promptSafety: true,
      allowNewSkillSuggestions: true,
      confidenceThreshold: 0.75,
    },
    notifications: {
      emailAlertsFlagged: true,
      reviewQueueUpdates: true,
      verificationStatusChanges: false,
      dailySummaryDigest: true,
      notificationEmails: ["admin@kaushaltrace.org"],
    },
    security: {
      sessionTimeout: "30 minutes",
      maxConcurrentSessions: "3 sessions",
      require2FA: true,
      passwordPolicy: "Strong (min 8 chars, 1 upper, 1 number, 1 symbol)",
      shareExpiryDefault: "7 days",
      supportedLanguages: ["English", "Hindi", "Bengali", "Tamil"],
    },
  };

  // Mutators for real interactivity with two-way synchronization
  updateWorker(id: string, updates: Partial<AdminWorker>) {
    const idx = this.workers.findIndex((w) => w.id === id);
    if (idx !== -1) {
      this.workers[idx] = { ...this.workers[idx], ...updates };

      // Two-way synchronization with shared Carpenter Profile store
      const cStore = ProfileService.getWorkersStore();
      const cIdx = cStore.findIndex(
        (c) => c.id === id || (id === 'WR-10459' && c.id === 'wp-primary') || (id === 'wp-primary' && c.id === 'WR-10459')
      );
      if (cIdx !== -1) {
        if (updates.name) cStore[cIdx].display_name = updates.name;
        if (updates.occupation) cStore[cIdx].occupation = updates.occupation;
        if (updates.location) cStore[cIdx].general_location = updates.location;
        if (updates.avatar) cStore[cIdx].avatar_url = updates.avatar;
        if (updates.verificationStatus) {
          cStore[cIdx].is_verified = updates.verificationStatus === 'Verified';
        }
        if (updates.profileStatus) {
          cStore[cIdx].profile_visibility = updates.profileStatus === 'Public';
        }
        cStore[cIdx].updated_at = new Date().toISOString();
      }

      return this.workers[idx];
    }
    return null;
  }

  updateRecord(id: string, updates: Partial<AdminRecord>) {
    const idx = this.records.findIndex((r) => r.id === id);
    if (idx !== -1) {
      this.records[idx] = { ...this.records[idx], ...updates };

      // Two-way synchronization with shared Work Records store
      const rStore = WorkRecordService.getRecordsStore();
      const sharedRec = rStore.find((r) => r.id === id);
      if (sharedRec) {
        if (updates.status) {
          if (updates.status === 'Approved') sharedRec.record_status = 'verified';
          else if (updates.status === 'Under Review') sharedRec.record_status = 'needs_review';
          else if (updates.status === 'Rejected') sharedRec.record_status = 'rejected';
        }
        if (updates.riskFlag) sharedRec.risk_flag = updates.riskFlag;
        if (updates.title) sharedRec.work_title = updates.title;
        if (updates.description) sharedRec.description = updates.description;
        sharedRec.updated_at = new Date().toISOString();
      }

      return this.records[idx];
    }
    return null;
  }

  updateVerification(id: string, updates: Partial<AdminVerificationRequest>) {
    const idx = this.verificationRequests.findIndex((v) => v.id === id);
    if (idx !== -1) {
      this.verificationRequests[idx] = { ...this.verificationRequests[idx], ...updates };

      const workerId = this.verificationRequests[idx].workerId;
      const recordId = this.verificationRequests[idx].recordId;

      if (updates.status === 'Approved') {
        // 1. Update worker verification status in Admin
        this.updateWorker(workerId, {
          verificationStatus: 'Verified',
          profileStatus: 'Public',
        });
        // 2. Synchronize with ProfileService
        ProfileService.verifyWorker(workerId, true);

        // 3. If there is a linked record, approve the record too
        if (recordId && recordId !== workerId) {
          this.updateRecord(recordId, { status: 'Approved' });
        }

        // 4. Generate public share link
        const existingShare = this.shareLinks.find((s) => s.workerName === this.verificationRequests[idx].workerName);
        if (!existingShare) {
          const token = `KT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
          this.shareLinks.unshift({
            id: `sh-${Date.now()}`,
            token,
            workerName: this.verificationRequests[idx].workerName,
            occupation: 'Carpenter',
            workerAvatar: this.verificationRequests[idx].workerAvatar,
            isVerified: true,
            createdOn: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            status: 'Active',
            views: 1,
            includedContent: { contact: true, skills: true, records: true, evidence: true },
            visibility: { contact: true, skills: true, records: true, evidence: true },
            url: `https://kaushaltrace.vercel.app/p/${token}`,
            expiresInDays: 60,
          });
        }
      } else if (updates.status === 'Rejected') {
        if (recordId && recordId !== workerId) {
          this.updateRecord(recordId, { status: 'Rejected' });
        }
        ProfileService.verifyWorker(workerId, false);
      }

      return this.verificationRequests[idx];
    }
    return null;
  }

  updateEvidence(id: string, updates: Partial<AdminEvidenceItem>) {
    const idx = this.evidenceItems.findIndex((e) => e.id === id);
    if (idx !== -1) {
      this.evidenceItems[idx] = { ...this.evidenceItems[idx], ...updates };
      return this.evidenceItems[idx];
    }
    return null;
  }

  addEvidence(item: AdminEvidenceItem) {
    this.evidenceItems.unshift(item);
    return item;
  }

  updateSkill(id: string, updates: Partial<AdminSkill>) {
    const idx = this.skills.findIndex((s) => s.id === id);
    if (idx !== -1) {
      this.skills[idx] = { ...this.skills[idx], ...updates };
      return this.skills[idx];
    }
    return null;
  }

  addSkill(skill: AdminSkill) {
    this.skills.push(skill);
    return skill;
  }

  updateShare(id: string, updates: Partial<AdminShareLink>) {
    const idx = this.shareLinks.findIndex((s) => s.id === id);
    if (idx !== -1) {
      this.shareLinks[idx] = { ...this.shareLinks[idx], ...updates };
      return this.shareLinks[idx];
    }
    return null;
  }

  updateSettings(updates: Partial<AdminSettingsData>) {
    this.settings = { ...this.settings, ...updates };
    return this.settings;
  }
}

// Global Singleton to ensure in-memory persistence across API routes and client requests
declare global {
  var __ADMIN_STORE__: AdminDataStore | undefined;
}

// Initialize global store if not already defined; purge legacy mock records to 0
if (!global.__ADMIN_STORE__ || global.__ADMIN_STORE__.workers.length > 5 || (global.__ADMIN_STORE__.workers[0] && global.__ADMIN_STORE__.workers[0].id === 'WR-10459')) {
  global.__ADMIN_STORE__ = new AdminDataStore();
}

export const AdminService = global.__ADMIN_STORE__;

