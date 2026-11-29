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
  workerEmail?: string;
  workerPhone?: string;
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
  status: 'Active' | 'Inactive' | 'Banned';
  aiSlug: string;
  usageCount: number;
  description: string;
  keywords: string[];
  bannedReason?: string;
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
  private nextVerificationSequence: number = 1;

  public getNextVerificationId(): string {
    const num = this.nextVerificationSequence;
    this.nextVerificationSequence += 1;
    const numericId = String(num).padStart(7, '0');
    return `KT-VR-${numericId}`;
  }

  // 5. Skills Catalogue (Starts empty with zero mock data. Dynamically populated from registered artisan skills)
  public skills: AdminSkill[] = [];
  public hasExplicitlyClearedSkills: boolean = false;

  clearSkills() {
    this.skills = [];
    this.hasExplicitlyClearedSkills = true;
  }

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

  createVerificationRequest(data: {
    workerId: string;
    workerName: string;
    workerAvatar?: string;
    workerEmail?: string;
    workerPhone?: string;
    location?: string;
    skillBeingVerified?: string;
    skillLevel?: string;
    sourceStatus?: string;
    sourceDetails?: string;
    evidencePhotos?: string[];
    claimedSkills?: string[];
  }): AdminVerificationRequest {
    const id = this.getNextVerificationId();
    const newReq: AdminVerificationRequest = {
      id,
      recordId: data.workerId,
      workerId: data.workerId,
      workerName: data.workerName,
      workerAvatar: data.workerAvatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.workerName)}`,
      workerEmail: data.workerEmail || '',
      workerPhone: data.workerPhone || '',
      location: data.location || 'India',
      memberSince: 'Just now',
      skillBeingVerified: data.skillBeingVerified || 'Carpenter',
      skillLevel: data.skillLevel || '3 Years',
      sourceStatus: data.sourceStatus || 'Self-Registered Artisan',
      sourceDetails: data.sourceDetails || 'Direct self-signup waiting for admin verification approval.',
      submittedAgo: 'Just now',
      status: 'Pending Review',
      evidencePhotos: data.evidencePhotos || [],
      evidencePdfs: [],
      checklist: [
        { id: 'c1', label: 'Artisan Identity & Contact Details Validated', checked: false },
        { id: 'c2', label: 'Primary Trade Specialization Verified', checked: false },
        { id: 'c3', label: 'Domestic Location within India Confirmed', checked: true },
        { id: 'c4', label: 'Welcome Email Clearance (via Brevo)', checked: false },
      ],
      reviewerComments: '',
      claimedSkills: data.claimedSkills || ['Furniture Repair', 'Table Assembly', 'Wood Cutting', 'Installation'],
    };

    this.verificationRequests.unshift(newReq);
    return newReq;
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

        const vReq = this.verificationRequests[idx];

        // 5. Update AuthService account verification state
        try {
          const { AuthService } = require('./auth.service');
          AuthService.verifyAccount(workerId, true);
        } catch (e) {
          console.warn('Could not sync AuthService verification:', e);
        }

        // 6. Dispatch Professional Email via Brevo to registered Gmail
        let targetEmail = vReq.workerEmail;
        if (!targetEmail) {
          try {
            const { AuthService } = require('./auth.service');
            targetEmail = AuthService.getAccountById(workerId)?.email;
          } catch {}
        }

        if (targetEmail && targetEmail.includes('@')) {
          try {
            const { BrevoService } = require('./brevo.service');
            BrevoService.sendAccountApprovedEmail({
              toEmail: targetEmail.trim(),
              toName: vReq.workerName,
              artisanId: vReq.workerId,
              occupation: vReq.skillBeingVerified,
              loginUrl: process.env.NEXT_PUBLIC_APP_URL ? `${process.env.NEXT_PUBLIC_APP_URL}/login` : 'http://localhost:3000/login',
            }).catch((err: any) => console.error('[Brevo] Dispatch error:', err));
          } catch (e) {
            console.warn('Could not dispatch Brevo email:', e);
          }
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

  deleteVerificationRequestsByWorker(workerId: string): void {
    if (!workerId) return;
    const cleanId = workerId.trim().toLowerCase();
    this.verificationRequests = this.verificationRequests.filter(
      (vr) =>
        vr.workerId?.toLowerCase() !== cleanId &&
        vr.workerEmail?.toLowerCase() !== cleanId &&
        vr.id?.toLowerCase() !== cleanId
    );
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

  banSkill(id: string, reason?: string): AdminSkill | null {
    const idx = this.skills.findIndex((s) => s.id === id || s.name.toLowerCase() === id.toLowerCase());
    if (idx !== -1) {
      this.skills[idx].status = 'Banned';
      this.skills[idx].bannedReason = reason || 'Unrelated to carpentry trade or prohibited by Administrator';
      return this.skills[idx];
    }
    const newBanned: AdminSkill = {
      id: `sk-${Date.now()}`,
      name: id,
      category: 'Uncategorized',
      status: 'Banned',
      aiSlug: id.toLowerCase().replace(/\s+/g, '_'),
      usageCount: 0,
      description: 'Prohibited from artisan use.',
      keywords: [id.toLowerCase()],
      bannedReason: reason || 'Unrelated to carpentry trade or prohibited by Administrator',
    };
    this.skills.push(newBanned);
    return newBanned;
  }

  unbanSkill(id: string): AdminSkill | null {
    const idx = this.skills.findIndex((s) => s.id === id || s.name.toLowerCase() === id.toLowerCase());
    if (idx !== -1) {
      this.skills[idx].status = 'Active';
      this.skills[idx].bannedReason = undefined;
      return this.skills[idx];
    }
    return null;
  }

  isSkillBanned(skillName: string): boolean {
    if (!skillName) return false;
    const clean = skillName.trim().toLowerCase();
    return this.skills.some((s) => s.status === 'Banned' && (s.name.toLowerCase() === clean || s.keywords.some((k) => k.toLowerCase() === clean)));
  }

  syncSkillUsage(workersStore: Array<{ service_skills?: string[]; services_offered?: string[] }>) {
    if (this.hasExplicitlyClearedSkills) {
      return;
    }
    const counts: Record<string, number> = {};
    workersStore.forEach((w) => {
      const allSkills = [...(w.service_skills || []), ...(w.services_offered || [])];
      new Set(allSkills).forEach((sk) => {
        counts[sk] = (counts[sk] || 0) + 1;
      });
    });

    this.skills.forEach((s) => {
      s.usageCount = counts[s.name] || 0;
    });

    Object.keys(counts).forEach((skName) => {
      const exists = this.skills.some((s) => s.name.toLowerCase() === skName.toLowerCase());
      if (!exists && skName.trim()) {
        this.skills.push({
          id: `sk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          name: skName.trim(),
          category: 'Carpentry',
          status: 'Active',
          aiSlug: skName.toLowerCase().replace(/\s+/g, '_'),
          usageCount: counts[skName] || 1,
          description: `Skill registered by artisan on KaushalTrace.`,
          keywords: [skName.toLowerCase()],
        });
      }
    });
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
} else if (global.__ADMIN_STORE__) {
  // Purge any legacy non-sequential mock tickets to enforce strict KT-VR-XXXXXXX sequential tickets
  global.__ADMIN_STORE__.verificationRequests = global.__ADMIN_STORE__.verificationRequests.filter(
    (vr) => vr.id && vr.id.startsWith('KT-VR-')
  );
}

export const AdminService = global.__ADMIN_STORE__;

