import { NextResponse } from 'next/server';
import { SkillTraceService } from '@/lib/services/skilltrace.service';

export async function GET() {
  const graph = await SkillTraceService.getGraphData();
  return NextResponse.json({ success: true, data: graph });
}
