import { NextResponse } from 'next/server';
import { SkillService } from '@/lib/services/skill.service';

export async function GET() {
  const skills = await SkillService.getAll();
  const categories = await SkillService.getCategories();
  return NextResponse.json({ success: true, data: { skills, categories } });
}
