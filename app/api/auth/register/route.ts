import { NextResponse } from 'next/server';
import { AuthService } from '@/lib/services/auth.service';
import { ProfileService } from '@/lib/services/profile.service';
import { AdminService } from '@/lib/services/admin.service';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, email, phone, password, occupation, experience, city, state, skills, bio, age } = body;

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and password are required.' },
        { status: 400 }
      );
    }

    if (age !== undefined && age !== null && age !== '') {
      const numAge = Number(age);
      if (isNaN(numAge) || numAge <= 18) {
        return NextResponse.json(
          { success: false, error: 'Age Restriction: You must be strictly above 18 years old to register.' },
          { status: 400 }
        );
      }
    }

    // 1. Create real sequential artisan account (starts at 0000001)
    const newAccount = AuthService.register({
      fullName,
      email,
      phone: phone || '',
      password,
      occupation: occupation || 'Master Carpenter',
      experience: experience || '1-2 Years (Developing)',
      city: city || '',
      state: state || '',
      skills: skills || [],
      bio: bio || '',
      age: age ? Number(age) : undefined,
    });

    // 2. Sync with ProfileService (Artisan Dashboard & Public Profile)
    await ProfileService.registerWorker({
      id: newAccount.artisanId,
      user_id: newAccount.id,
      display_name: newAccount.fullName,
      occupation: newAccount.occupation,
      general_location: newAccount.location,
      contact_phone: newAccount.phone,
      contact_email: newAccount.email,
      experience_years: newAccount.experience,
      service_skills: newAccount.skills,
      services_offered: newAccount.skills,
      about_me: newAccount.bio,
      avatar_url: newAccount.avatarUrl,
      is_verified: false,
    });

    // 3. Dispatch ticket to Admin Verification Queue (/admin/verification)
    AdminService.createVerificationRequest({
      workerId: newAccount.artisanId,
      workerName: newAccount.fullName,
      workerAvatar: newAccount.avatarUrl,
      workerEmail: newAccount.email,
      workerPhone: newAccount.phone,
      location: newAccount.location,
      skillBeingVerified: newAccount.occupation,
      skillLevel: newAccount.experience,
      sourceStatus: 'Self-Registered Artisan',
      sourceDetails: `Direct signup from ${newAccount.location}. Awaiting admin review and approval.`,
      claimedSkills: newAccount.skills,
    });

    const response = NextResponse.json({ success: true, user: newAccount });
    // Session cookies (omit maxAge) so closing the browser naturally expires the session
    response.cookies.set('kt_artisan_session', newAccount.artisanId, {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
    });
    response.cookies.set('kt_user_id', newAccount.id, {
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
    });

    return response;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Registration failed.' },
      { status: 400 }
    );
  }
}
