import { createHash, randomBytes } from 'crypto';
import { ProfileShare } from '@/types/database';
import { ProfileService } from './profile.service';
import { WorkRecordService } from './work-record.service';
import { SkillService } from './skill.service';

export class SharingService {
  private static shares: Map<string, ProfileShare> = new Map();

  static generateRawToken(): string {
    return randomBytes(16).toString('base64url');
  }

  static hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  static async createShareLink(options?: Partial<ProfileShare>): Promise<{ rawToken: string; share: ProfileShare }> {
    const rawToken = this.generateRawToken();
    const tokenHash = this.hashToken(rawToken);

    const share: ProfileShare = {
      id: `share-${Date.now()}`,
      worker_profile_id: global.__SHARED_CARPENTERS__?.[0]?.id || 'artisan-primary',
      token_hash: tokenHash,
      token_last4: rawToken.slice(-4),
      raw_token: rawToken,
      is_active: true,
      include_introduction: options?.include_introduction ?? true,
      include_contact: options?.include_contact ?? false,
      include_skills: options?.include_skills ?? true,
      include_work_records: options?.include_work_records ?? true,
      include_evidence: options?.include_evidence ?? true,
      include_skilltrace: options?.include_skilltrace ?? true,
      views_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    this.shares.set(tokenHash, share);
    // Also store by rawToken for instant in-memory lookup during demo
    this.shares.set(rawToken, share);

    return { rawToken, share };
  }

  static async resolvePublicProfile(token: string) {
    const tokenHash = this.hashToken(token);
    const share = this.shares.get(tokenHash) || this.shares.get(token) || {
      // Default fallback share for demo links
      id: 'demo-share',
      worker_profile_id: global.__SHARED_CARPENTERS__?.[0]?.id || 'artisan-primary',
      token_hash: tokenHash,
      is_active: true,
      include_introduction: true,
      include_contact: false,
      include_skills: true,
      include_work_records: true,
      include_evidence: true,
      include_skilltrace: true,
      views_count: 14,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    if (!share.is_active) return null;

    const profile = await ProfileService.getProfile();
    const records = await WorkRecordService.getAll('Verified');
    const skills = await SkillService.getAll();

    return {
      share,
      worker: {
        name: profile.display_name,
        occupation: profile.occupation,
        location: profile.general_location,
        experience: profile.experience_years,
        introduction: share.include_introduction ? profile.introduction : null,
        contact: share.include_contact ? profile.contact_phone : null,
        isVerified: profile.is_verified,
      },
      skills: share.include_skills ? skills.slice(0, 6) : [],
      records: share.include_work_records ? records.slice(0, 4) : [],
    };
  }
}
