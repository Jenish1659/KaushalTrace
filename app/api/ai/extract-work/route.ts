import { NextResponse } from 'next/server';
import { AIExtractionService } from '@/lib/services/ai-extraction.service';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const transcript = body.transcript || body.text || '';
    
    if (!transcript) {
      return NextResponse.json({ success: false, error: 'Transcript is required' }, { status: 400 });
    }

    const extraction = await AIExtractionService.extractFromTranscript(transcript);
    return NextResponse.json({ success: true, data: extraction });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'AI Extraction failed' }, { status: 500 });
  }
}
