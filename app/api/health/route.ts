import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'KaushalTrace API',
    timestamp: new Date().toISOString(),
    supabaseProject: 'pufokhylcmvnfkmsywcl',
  });
}
