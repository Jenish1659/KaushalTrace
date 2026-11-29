import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { ProfileService } from '@/lib/services/profile.service';
import { AdminService } from '@/lib/services/admin.service';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const cookieStore = await cookies();
  const workerId = searchParams.get('workerId') || searchParams.get('artisanId') || cookieStore.get('kt_artisan_session')?.value || cookieStore.get('kt_user_id')?.value || undefined;
  const profile = await ProfileService.getProfile(workerId);
  return NextResponse.json({ success: true, data: profile });
}

export async function PATCH(req: Request) {
  try {
    const updates = await req.json();
    const candidateSkills = updates.service_skills || updates.skills || updates.services_offered;
    if (Array.isArray(candidateSkills)) {
      for (const sk of candidateSkills) {
        if (AdminService.isSkillBanned(sk)) {
          return NextResponse.json(
            { success: false, error: `The skill "${sk}" is prohibited and cannot be added because the admin determined it is not related to carpentry.` },
            { status: 400 }
          );
        }
      }
    }

    const cookieStore = await cookies();
    const workerId = cookieStore.get('kt_artisan_session')?.value || undefined;
    const updated = await ProfileService.updateProfile(updates, workerId);

    // Sync skill usage metrics
    try {
      AdminService.syncSkillUsage(ProfileService.getWorkersStore());
    } catch {}

    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const cookieStore = await cookies();
    const workerId = cookieStore.get('kt_artisan_session')?.value || undefined;
    const updated = await ProfileService.updateProfile(data, workerId);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
