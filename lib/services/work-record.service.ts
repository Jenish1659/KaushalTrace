import { WorkRecord, RecordStatus } from '@/types/database';
import { supabase } from '@/lib/supabase/client';

export interface WorkRecordStats {
  total: number;
  approved: number;
  underReview: number;
  flagged: number;
  draft: number;
  totalEarnings: number;
}

// Global Shared Store for Two-Way Sync between Carpenter Dashboard and Admin Panel
declare global {
  var __SHARED_WORK_RECORDS__: WorkRecord[] | undefined;
}

// Zero-data clean slate baseline (starts at 0)
const INITIAL_WORK_RECORDS: WorkRecord[] = [];

if (!global.__SHARED_WORK_RECORDS__) {
  global.__SHARED_WORK_RECORDS__ = INITIAL_WORK_RECORDS;
} else if (global.__SHARED_WORK_RECORDS__.length > 0 && global.__SHARED_WORK_RECORDS__[0]?.id?.startsWith('WR-0017')) {
  // Clear any legacy mock records
  global.__SHARED_WORK_RECORDS__ = [];
}

export class WorkRecordService {
  static getRecordsStore(): WorkRecord[] {
    if (!global.__SHARED_WORK_RECORDS__) {
      global.__SHARED_WORK_RECORDS__ = [];
    }
    return global.__SHARED_WORK_RECORDS__;
  }

  static async getAll(statusFilter?: string, searchQuery?: string, workerId?: string): Promise<WorkRecord[]> {
    // If Supabase is connected with real credentials, fetch real records from database
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        let query = supabase.from('work_records').select('*').order('created_at', { ascending: false });
        if (workerId) {
          query = query.eq('worker_profile_id', workerId);
        }
        if (statusFilter && statusFilter !== 'All') {
          const s = statusFilter.toLowerCase();
          if (s === 'verified') query = query.eq('record_status', 'verified');
          else if (s === 'under review') query = query.eq('record_status', 'needs_review');
          else if (s === 'draft') query = query.eq('record_status', 'draft');
          else if (s === 'rejected') query = query.eq('record_status', 'rejected');
        }
        if (searchQuery) {
          query = query.ilike('work_title', `%${searchQuery}%`);
        }
        const { data, error } = await query;
        if (!error && data) {
          return data as WorkRecord[];
        }
      } catch (err) {
        console.warn('Supabase fetch failed, falling back to local real store:', err);
      }
    }

    const store = this.getRecordsStore();
    let result = [...store];

    if (workerId) {
      result = result.filter(
        (r) => r.worker_profile_id === workerId || (r as any).worker_id === workerId
      );
    }

    if (statusFilter && statusFilter !== 'All') {
      const s = statusFilter.toLowerCase();
      result = result.filter((r) => {
        if (s === 'verified') return r.record_status === 'verified';
        if (s === 'under review') return r.record_status === 'needs_review';
        if (s === 'draft') return r.record_status === 'draft';
        if (s === 'rejected') return r.record_status === 'rejected';
        return true;
      });
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.work_title.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q) ||
          r.customer_name?.toLowerCase().includes(q)
      );
    }

    return result;
  }

  static async getById(id: string, workerId?: string): Promise<WorkRecord | null> {
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        let query = supabase.from('work_records').select('*').eq('id', id);
        if (workerId) query = query.eq('worker_profile_id', workerId);
        const { data, error } = await query.single();
        if (!error && data) return data as WorkRecord;
      } catch {
        // Fallback to local
      }
    }
    const store = this.getRecordsStore();
    const rec = store.find((r) => r.id === id &&
      (!workerId || r.worker_profile_id === workerId || (r as WorkRecord & { worker_id?: string }).worker_id === workerId));
    return rec || null;
  }

  static async create(data: Partial<WorkRecord> & { earnings?: number; evidence_images?: string[]; audio_url?: string }): Promise<WorkRecord> {
    const store = this.getRecordsStore();
    const primaryImg = data.evidence_images?.[0] || data.thumbnail || '';
    const { AuthService } = require('./auth.service');
    const activeArtisanId = AuthService.getCurrentUser()?.artisanId || 'KT-ART-0000001';
    const newRecord: WorkRecord = {
      id: `WR-${Math.floor(10000 + Math.random() * 90000)}`,
      worker_profile_id: data.worker_profile_id || activeArtisanId,
      work_title: data.work_title || 'Untitled Carpentry Work',
      description: data.description || '',
      original_transcript: data.original_transcript || '',
      source_type: data.source_type || 'voice',
      occupation: data.occupation || 'Carpenter',
      work_type: data.work_type || 'Custom Work',
      customer_name: data.customer_name || 'Client',
      location: data.location || 'India',
      tasks: data.tasks || [],
      tools: data.tools || [],
      materials: data.materials || [],
      work_date: data.work_date || new Date().toISOString().split('T')[0],
      duration_text: data.duration_text || '3 hours',
      record_status: data.record_status || 'needs_review',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      notes: data.notes || '',
      thumbnail: primaryImg,
      linked_skills: data.linked_skills || ['Carpentry', 'Wood Working'],
      earnings: typeof data.earnings === 'number' ? data.earnings : (Number(data.earnings) || 0),
      evidence_images: data.evidence_images || [],
      audio_url: data.audio_url || undefined,
    };

    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('work_records').insert([newRecord]);
      } catch {
        // Local fallback
      }
    }

    store.unshift(newRecord);

    // Two-way synchronization with Admin Service
    if (global.__ADMIN_STORE__) {
      const adminStore = global.__ADMIN_STORE__;
      const activeWorker = global.__SHARED_CARPENTERS__?.[0];
      const artisanName = activeWorker?.display_name || data.customer_name || 'Artisan Craftsman';
      const artisanAvatar = activeWorker?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(artisanName)}`;
      const allEvidenceThumbnails = data.evidence_images && data.evidence_images.length > 0 
        ? data.evidence_images 
        : [primaryImg];

      adminStore.records.unshift({
        id: newRecord.id,
        workerName: artisanName,
        workerAvatar: artisanAvatar,
        skillCategory: newRecord.occupation || 'Carpentry',
        submittedOn: 'Just now',
        evidenceCount: allEvidenceThumbnails.length,
        status: newRecord.record_status === 'verified' ? 'Approved' : 'Under Review',
        riskFlag: newRecord.risk_flag || 'Low',
        title: newRecord.work_title,
        description: newRecord.description || '',
        extractedTasks: newRecord.tasks,
        toolsUsed: newRecord.tools,
        materialsUsed: newRecord.materials,
        suggestedSkills: [
          { name: `${newRecord.work_type || 'Carpentry'} (Primary)`, type: 'Primary', checked: true }
        ],
        evidenceThumbnails: allEvidenceThumbnails,
        mainImage: primaryImg,
        earnings: newRecord.earnings || 0,
      });
    }

    return newRecord;
  }

  static async updateRecord(id: string, updates: Partial<WorkRecord>): Promise<WorkRecord | null> {
    const store = this.getRecordsStore();
    const idx = store.findIndex((r) => r.id === id);
    if (idx !== -1) {
      store[idx] = {
        ...store[idx],
        ...updates,
        updated_at: new Date().toISOString(),
      };
      if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
        try {
          await supabase.from('work_records').update(updates).eq('id', id);
        } catch {}
      }

      // Sync to Admin service
      if (global.__ADMIN_STORE__) {
        const adminRec = global.__ADMIN_STORE__.records.find((r) => r.id === id);
        if (adminRec) {
          if (updates.work_title) adminRec.title = updates.work_title;
          if (updates.description) adminRec.description = updates.description;
          if (updates.tasks) adminRec.extractedTasks = updates.tasks;
          if (updates.tools) adminRec.toolsUsed = updates.tools;
          if (updates.materials) adminRec.materialsUsed = updates.materials;
          if (updates.record_status) {
            if (updates.record_status === 'verified') adminRec.status = 'Approved';
            else if (updates.record_status === 'needs_review') adminRec.status = 'Under Review';
            else if (updates.record_status === 'rejected') adminRec.status = 'Rejected';
          }
        }
      }

      return store[idx];
    }
    return null;
  }

  static async deleteRecord(id: string): Promise<boolean> {
    const store = this.getRecordsStore();
    const idx = store.findIndex((r) => r.id === id);
    if (idx !== -1) {
      store.splice(idx, 1);
      if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
        try {
          await supabase.from('work_records').delete().eq('id', id);
        } catch {}
      }

      // Sync to Admin service
      if (global.__ADMIN_STORE__) {
        const aIdx = global.__ADMIN_STORE__.records.findIndex((r) => r.id === id);
        if (aIdx !== -1) global.__ADMIN_STORE__.records.splice(aIdx, 1);
      }

      return true;
    }
    return false;
  }

  static async updateStatus(id: string, status: RecordStatus): Promise<boolean> {
    const store = this.getRecordsStore();
    const rec = store.find((r) => r.id === id);
    if (rec) {
      rec.record_status = status;
      rec.updated_at = new Date().toISOString();
      if (status === 'verified' && !rec.confirmed_at) {
        rec.confirmed_at = new Date().toISOString();
      }
    }
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('work_records').update({ record_status: status }).eq('id', id);
      } catch {}
    }

    // Sync to Admin service
    if (global.__ADMIN_STORE__) {
      const adminRec = global.__ADMIN_STORE__.records.find((r) => r.id === id);
      if (adminRec) {
        if (status === 'verified') adminRec.status = 'Approved';
        else if (status === 'needs_review') adminRec.status = 'Under Review';
        else if (status === 'rejected') adminRec.status = 'Rejected';
      }
    }

    return !!rec;
  }

  static deleteRecordsByWorker(workerId: string): number {
    if (!workerId) return 0;
    const cleanId = workerId.trim().toLowerCase();
    const store = this.getRecordsStore();
    const initialLen = store.length;
    global.__SHARED_WORK_RECORDS__ = store.filter(
      (r) => r.worker_profile_id?.toLowerCase() !== cleanId
    );
    if (global.__ADMIN_STORE__) {
      global.__ADMIN_STORE__.records = global.__ADMIN_STORE__.records.filter(
        (r) => (r as any).workerId?.toLowerCase() !== cleanId
      );
    }
    return initialLen - (global.__SHARED_WORK_RECORDS__?.length ?? 0);
  }

  static async getStats(): Promise<WorkRecordStats> {
    const records = await this.getAll();
    const verifiedRecords = records.filter((r) => r.record_status === 'verified');
    const stats: WorkRecordStats = {
      total: records.length,
      approved: verifiedRecords.length,
      underReview: records.filter((r) => r.record_status === 'needs_review').length,
      flagged: records.filter((r) => r.risk_flag === 'High' || r.risk_flag === 'Medium').length,
      draft: records.filter((r) => r.record_status === 'draft').length,
      totalEarnings: verifiedRecords.reduce((sum, r) => sum + (Number(r.earnings) || 0), 0),
    };
    return stats;
  }
}
