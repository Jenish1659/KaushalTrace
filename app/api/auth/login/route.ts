import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/services/auth.service';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier, password } = body;

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, error: 'Please enter your Email / Artisan ID and Password.' },
        { status: 400 }
      );
    }

    const user = AuthService.login(identifier, password);
    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Authentication failed.' },
      { status: 401 }
    );
  }
}
