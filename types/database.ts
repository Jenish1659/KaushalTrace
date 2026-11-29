export type RecordStatus = 'draft' | 'needs_review' | 'confirmed' | 'archived' | 'rejected' | 'verified';
export type SourceType = 'voice' | 'text' | 'manual';
export type SkillConnectionSource = 'ai_suggested' | 'user_added' | 'manual';
export type SkillStatus = 'suggested' | 'confirmed' | 'rejected' | 'verified';
export type EvidenceType = 'photo' | 'document' | 'video' | 'voice_note' | 'certificate' | 'other';
export type UserRole = 'worker' | 'admin' | 'supervisor' | 'reviewer';

export interface WorkerProfile {
  id: string;
  user_id: string;
  display_name: string;
  occupation: string;
  introduction?: string | null;
  general_location?: string | null;
  preferred_language: string;
  profile_photo_path?: string | null;
  contact_phone?: string | null;
  experience_years?: string | null;
  is_verified?: boolean;
  profile_visibility?: boolean;
  contact_visibility?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  slug: string;
  skill_name: string;
  category: string;
  description?: string | null;
  occupation: string;
  is_active: boolean;
  strength?: number;
  confidence?: number;
  created_at?: string;
}

export interface WorkRecordSkill {
  id: string;
  worker_profile_id: string;
  work_record_id: string;
  skill_id: string;
  skill?: Skill;
  connection_source: SkillConnectionSource;
  skill_status: SkillStatus;
  ai_reason?: string | null;
  confidence?: number;
  created_at: string;
}

export interface EvidenceItem {
  id: string;
  worker_profile_id: string;
  work_record_id?: string | null;
  storage_bucket: string;
  storage_path: string;
  file_name: string;
  mime_type: string;
  file_size_bytes: number;
  evidence_type: EvidenceType;
  description?: string | null;
  source_description?: string | null;
  is_verified?: boolean;
  created_at: string;
}

export interface WorkRecord {
  id: string;
  worker_profile_id: string;
  work_title: string;
  description?: string | null;
  original_transcript?: string | null;
  source_type: SourceType;
  occupation: string;
  work_type?: string | null;
  customer_name?: string | null;
  location?: string | null;
  tasks: string[];
  tools: string[];
  materials: string[];
  work_context?: string | null;
  work_date?: string | null;
  duration_text?: string | null;
  quantity_text?: string | null;
  notes?: string | null;
  record_status: RecordStatus;
  confirmed_at?: string | null;
  created_at: string;
  updated_at: string;
  skills?: Skill[];
  evidence?: EvidenceItem[];
  risk_flag?: 'Low' | 'Medium' | 'High';
  earnings?: number;
  thumbnail?: string;
  linked_skills?: string[];
  evidence_images?: string[];
  audio_url?: string;
}

export interface ProfileShare {
  id: string;
  worker_profile_id: string;
  token_hash: string;
  raw_token?: string;
  token_last4?: string;
  is_active: boolean;
  include_introduction: boolean;
  include_contact: boolean;
  include_skills: boolean;
  include_work_records: boolean;
  include_evidence: boolean;
  include_skilltrace: boolean;
  expires_at?: string | null;
  views_count?: number;
  created_at: string;
  updated_at: string;
}

// -------------------------------------------------------------------------
// Complete ER Diagram Entity Types (Matching Detailed ER Diagram Reference)
// -------------------------------------------------------------------------

export interface WorkerSettings {
  id: string;
  worker_profile_id: string;
  voice_language: string;
  notification_preferences: {
    email_alerts: boolean;
    sms_alerts: boolean;
    review_updates: boolean;
  };
  privacy_preferences: {
    show_contact: boolean;
    show_earnings: boolean;
    public_search: boolean;
  };
  share_defaults: {
    include_skills: boolean;
    include_records: boolean;
    include_evidence: boolean;
  };
  created_at: string;
  updated_at: string;
}

export interface VerificationRequestEntity {
  id: string;
  worker_profile_id: string;
  work_record_id: string;
  evidence_file_id?: string | null;
  status: 'Pending Review' | 'Approved' | 'Flagged' | 'Rejected';
  submitted_at: string;
  reviewed_at?: string | null;
  assigned_admin_id?: string | null;
}

export interface VerificationDecisionEntity {
  id: string;
  verification_request_id: string;
  admin_user_id: string;
  decision: 'verify' | 'request_changes' | 'reject';
  notes?: string | null;
  decided_at: string;
}

export interface ReviewAssignmentEntity {
  id: string;
  verification_request_id: string;
  admin_user_id: string;
  assigned_at: string;
  status: 'pending' | 'in_review' | 'completed';
}

export interface PublicShareItemEntity {
  id: string;
  public_share_id: string;
  work_record_id?: string | null;
  skill_id?: string | null;
  evidence_file_id?: string | null;
}

export interface NotificationEntity {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface AuditLogEntity {
  id: string;
  user_id: string;
  entity_type: string;
  entity_id: string;
  action: string;
  metadata?: Record<string, any>;
  created_at: string;
}

export interface AIUsageLogEntity {
  id: string;
  worker_profile_id?: string | null;
  work_record_id?: string | null;
  action_type: string;
  model_name: string;
  input_summary?: string | null;
  output_status: string;
  created_at: string;
}

