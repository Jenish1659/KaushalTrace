import { NextResponse } from 'next/server';
import { AIExtractionService } from '@/lib/services/ai-extraction.service';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const transcript = body.transcript || body.text || '';
    const manualLocation = body.location || '';
    const targetLanguage = body.targetLanguage || body.language || 'en';
    const spokenLanguage = body.spokenLanguage || '';
    
    if (!transcript || !transcript.trim()) {
      return NextResponse.json({ 
        success: false, 
        error: 'Work description or voice transcription is required' 
      }, { status: 400 });
    }

    const validationResult = await AIExtractionService.extractFromTranscript(
      transcript, 
      manualLocation, 
      targetLanguage, 
      spokenLanguage
    );

    if (!validationResult.isValid) {
      return NextResponse.json({
        success: false,
        isCarpentryRelated: validationResult.isCarpentryRelated,
        isLocationWithinIndia: validationResult.isLocationWithinIndia,
        error: validationResult.error || 'Validation failed'
      }, { status: 422 });
    }

    return NextResponse.json({ 
      success: true, 
      isCarpentryRelated: true,
      isLocationWithinIndia: true,
      data: validationResult.data 
    });
  } catch (error: any) {
    console.error('AI Extraction error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'AI Extraction failed' 
    }, { status: 500 });
  }
}
