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

export class WorkRecordService {
  // Real in-memory store initialized strictly from 0 (zero fake/mock data)
  private static records: WorkRecord[] = [];

  static async getAll(statusFilter?: string, searchQuery?: string): Promise<WorkRecord[]> {
    // If Supabase is connected with real credentials, fetch real records from database
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        let query = supabase.from('work_records').select('*').order('created_at', { ascending: false });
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

    let result = [...this.records];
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

  static async getById(id: string): Promise<WorkRecord | null> {
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        const { data, error } = await supabase.from('work_records').select('*').eq('id', id).single();
        if (!error && data) return data as WorkRecord;
      } catch {
        // Fallback to local
      }
    }
    const rec = this.records.find((r) => r.id === id);
    return rec || null;
  }

  static async create(data: Partial<WorkRecord> & { earnings?: number }): Promise<WorkRecord> {
    const newRecord: WorkRecord = {
      id: `rec-${Date.now()}`,
      worker_profile_id: data.worker_profile_id || 'wp-active',
      work_title: data.work_title || 'Untitled Carpentry Work',
      description: data.description || '',
      original_transcript: data.original_transcript || '',
      source_type: data.source_type || 'voice',
      occupation: data.occupation || 'Carpenter',
      work_type: data.work_type || 'Custom Work',
      customer_name: data.customer_name || 'Client',
      location: data.location || '',
      tasks: data.tasks || [],
      tools: data.tools || [],
      materials: data.materials || [],
      work_date: data.work_date || new Date().toISOString().split('T')[0],
      duration_text: data.duration_text || '',
      record_status: data.record_status || 'needs_review',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      notes: data.notes || '',
    };

    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('work_records').insert([newRecord]);
      } catch {
        // Local fallback
      }
    }

    this.records.unshift(newRecord);
    return newRecord;
  }

  static async updateStatus(id: string, status: RecordStatus): Promise<boolean> {
    const rec = this.records.find((r) => r.id === id);
    if (rec) {
      rec.record_status = status;
      rec.updated_at = new Date().toISOString();
    }
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('work_records').update({ record_status: status }).eq('id', id);
      } catch {}
    }
    return !!rec;
  }

  static async getStats(): Promise<WorkRecordStats> {
    const records = await this.getAll();
    const stats: WorkRecordStats = {
      total: records.length,
      approved: records.filter((r) => r.record_status === 'verified').length,
      underReview: records.filter((r) => r.record_status === 'needs_review').length,
      flagged: records.filter((r) => r.risk_flag === 'High' || r.risk_flag === 'Medium').length,
      draft: records.filter((r) => r.record_status === 'draft').length,
      totalEarnings: 0, // Starts at 0
    };
    return stats;
  }
}
