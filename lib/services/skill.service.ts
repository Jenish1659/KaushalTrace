import { INITIAL_CARPENTER_SKILLS } from '@/constants/routes';
import { Skill } from '@/types/database';
import { supabase } from '@/lib/supabase/client';

export interface CarpenterSkillItem extends Skill {
  records_count?: number;
  last_updated?: string;
  is_verified_status?: boolean;
  recent_evidence?: string[];
}

export class SkillService {
  // Official trade skill taxonomy definitions matching carpernter UI 6.png
  private static taxonomy: CarpenterSkillItem[] = [
    {
      id: 'sk-1',
      slug: 'furniture-repair',
      skill_name: 'Furniture Repair',
      category: 'Repair',
      description: 'Stabilizing, re-gluing joints, structural overhaul and restoration of chairs, tables, and cabinets.',
      occupation: 'Carpenter',
      is_active: true,
      strength: 92,
      confidence: 95,
      records_count: 16,
      is_verified_status: true,
      last_updated: 'Jun 28, 2025',
      recent_evidence: ['/images/carpenter/thumb_chair_repair.png', '/images/carpenter/ev_chair_process.png']
    },
    {
      id: 'sk-2',
      slug: 'table-assembly',
      skill_name: 'Table Assembly',
      category: 'Assembly',
      description: 'Ability to assemble wooden furniture (tables, chairs, desks) with proper fit, strength, and finishing.',
      occupation: 'Carpenter',
      is_active: true,
      strength: 88,
      confidence: 92,
      records_count: 12,
      is_verified_status: true,
      last_updated: 'Jun 26, 2025',
      recent_evidence: ['/images/carpenter/thumb_dining_table.png', '/images/carpenter/ev_table_assembly.png']
    },
    {
      id: 'sk-3',
      slug: 'wood-cutting',
      skill_name: 'Wood Cutting',
      category: 'Carpentry',
      description: 'Precision dimensioning, rip cuts, bevel cuts, and timber mortising with power and hand tools.',
      occupation: 'Carpenter',
      is_active: true,
      strength: 78,
      confidence: 85,
      records_count: 10,
      is_verified_status: true,
      last_updated: 'Jun 24, 2025',
      recent_evidence: ['/images/carpenter/ev_parts_materials.png', '/images/carpenter/thumb_shelf_setup.png']
    },
    {
      id: 'sk-4',
      slug: 'installation',
      skill_name: 'Installation',
      category: 'Installation',
      description: 'On-site installation, wall mounting, leveling, and fitting of modular units and door fixtures.',
      occupation: 'Carpenter',
      is_active: true,
      strength: 80,
      confidence: 88,
      records_count: 8,
      is_verified_status: true,
      last_updated: 'Jun 28, 2025',
      recent_evidence: ['/images/carpenter/thumb_wardrobe.png', '/images/carpenter/thumb_wall_shelf.png']
    },
    {
      id: 'sk-5',
      slug: 'finishing',
      skill_name: 'Finishing',
      category: 'Finishing',
      description: 'Sanding, staining, French polishing, lacquer sealing and surface preservation of wood.',
      occupation: 'Carpenter',
      is_active: true,
      strength: 76,
      confidence: 82,
      records_count: 7,
      is_verified_status: true,
      last_updated: 'Jun 20, 2025',
      recent_evidence: ['/images/carpenter/ev_chair_after.png', '/images/carpenter/dt_hero_large.png']
    },
    {
      id: 'sk-6',
      slug: 'custom-wood-work',
      skill_name: 'Custom Wood Work',
      category: 'Craftsmanship',
      description: 'Bespoke joinery, decorative inlays, ornamental carving and handcrafted specialty furniture.',
      occupation: 'Carpenter',
      is_active: true,
      strength: 80,
      confidence: 80,
      records_count: 9,
      is_verified_status: false, // Not Verified in carpernter UI 6.png
      last_updated: 'Jun 18, 2025',
      recent_evidence: ['/images/carpenter/thumb_dining_table.png', '/images/carpenter/thumb_shelf_setup.png']
    }
  ];

  static async getAll(): Promise<CarpenterSkillItem[]> {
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
