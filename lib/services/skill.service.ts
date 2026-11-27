import { INITIAL_CARPENTER_SKILLS } from '@/constants/routes';
import { Skill } from '@/types/database';
import { supabase } from '@/lib/supabase/client';

export class SkillService {
  // Official trade skill taxonomy definitions (strength starts at 0 until verified by real records)
  private static taxonomy: Skill[] = INITIAL_CARPENTER_SKILLS.map((s, idx) => ({
    id: `sk-${idx + 1}`,
    slug: s.slug,
    skill_name: s.name,
    category: s.category,
    description: s.description,
    occupation: 'Carpenter',
    is_active: true,
    strength: 0, // Starts at 0
    confidence: 0, // Starts at 0
  }));

  static async getAll(): Promise<Skill[]> {
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        const { data, error } = await supabase.from('skills').select('*');
        if (!error && data && data.length > 0) return data as Skill[];
      } catch {}
    }
    return [...this.taxonomy];
  }

  static async getCategories(): Promise<string[]> {
    const categories = new Set(INITIAL_CARPENTER_SKILLS.map((s) => s.category));
    return Array.from(categories);
  }

  static matchSkillsFromText(text: string): { slug: string; name: string; category: string; confidence: number }[] {
    const lower = text.toLowerCase();
    const matches: { slug: string; name: string; category: string; confidence: number }[] = [];

    INITIAL_CARPENTER_SKILLS.forEach((skill) => {
      let score = 0;
      if (lower.includes(skill.slug.replace('-', ' '))) score += 40;
      if (lower.includes(skill.name.toLowerCase())) score += 50;

      if (skill.slug.includes('table') && lower.includes('table')) score += 35;
      if (skill.slug.includes('chair') && lower.includes('chair')) score += 35;
      if (skill.slug.includes('repair') && (lower.includes('repair') || lower.includes('fix'))) score += 30;
      if (skill.slug.includes('assembly') && (lower.includes('assembl') || lower.includes('setup'))) score += 30;
      if (skill.slug.includes('cut') && lower.includes('cut')) score += 35;
      if (skill.slug.includes('finish') && (lower.includes('polish') || lower.includes('sand') || lower.includes('finish'))) score += 35;

      if (score > 30) {
        matches.push({
          slug: skill.slug,
          name: skill.name,
          category: skill.category,
          confidence: Math.min(100, 70 + Math.floor(score * 0.3)),
        });
      }
    });

    return matches;
  }
}
