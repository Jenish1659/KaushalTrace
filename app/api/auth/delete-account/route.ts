import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { AuthService } from '@/lib/services/auth.service';
import { ProfileService } from '@/lib/services/profile.service';
import { WorkRecordService } from '@/lib/services/work-record.service';
import { AdminService } from '@/lib/services/admin.service';

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const sessionToken =
      cookieStore.get('kt_artisan_session')?.value ||
      cookieStore.get('kt_user_id')?.value;

    const body = await req.json().catch(() => ({}));
    const reason = (body.reason || '').trim();
    const confirmationPhrase = (body.confirmationPhrase || '').trim();

    // 1. Strict Confirmation Phrase Validation Gate
    if (confirmationPhrase.toLowerCase() !== 'delete my account') {
      return NextResponse.json(
        {
          success: false,
          error: 'Confirmation phrase is invalid. You must type exactly "delete my account" to confirm permanent account deletion.',
        },
        { status: 400 }
      );
    }

    if (!reason) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please select or provide a reason for deleting your account.',
        },
        { status: 400 }
      );
    }

    // 2. Resolve Artisan Account
    let targetAccount = AuthService.getCurrentUser(sessionToken);
    let targetId = targetAccount?.artisanId || sessionToken || '';

    const explicitId = typeof body.artisanId === 'string' ? body.artisanId.trim() : '';
    if (!targetId && explicitId) {
      targetId = explicitId;
      targetAccount = AuthService.getAccountById(explicitId);
    }

    if (!targetId) {
      return NextResponse.json(
        {
          success: false,
          error: 'No active artisan account session found to delete.',
        },
        { status: 401 }
      );
    }

    // 3. Complete Cascade Permanent Deletion
    AuthService.deleteAccount(targetId);
    await ProfileService.deleteWorker(targetId);
    WorkRecordService.deleteRecordsByWorker(targetId);
    AdminService.deleteVerificationRequestsByWorker(targetId);

    // 4. Invalidate and Expire Session Cookies
    const response = NextResponse.json({
      success: true,
      message: 'Your artisan account, work history, and profile have been permanently deleted.',
    });

    response.cookies.set('kt_artisan_session', '', {
      path: '/',
      httpOnly: false,
      maxAge: 0,
    });
    response.cookies.set('kt_user_id', '', {
      path: '/',
      httpOnly: false,
      maxAge: 0,
    });

    return response;
  } catch (error: any) {
    console.error('Account deletion error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to delete account. Please try again.',
      },
      { status: 500 }
    );
  }
}
