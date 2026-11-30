// Real Authentication & Sequential Artisan Identity Service
// IDs strictly start at 0000001 (e.g., KT-ART-0000001)

export function adminCredentialsMatch(username: string, password: string) {
  const configuredUsername = process.env.ADMIN_USERNAME?.trim().toLowerCase();
  const validUsername = configuredUsername
    ? username === configuredUsername
    : ['admin', 'admin@kaushaltrace.org', 'superadmin'].includes(username);
  return validUsername && Boolean(process.env.ADMIN_PASSWORD) && password === process.env.ADMIN_PASSWORD;
}

export interface ArtisanAccount {
  id: string;
  artisanId: string;       // e.g. "KT-ART-0000001"
  numericId: string;       // e.g. "0000001"
  fullName: string;
  email: string;
  phone: string;
  password: string;
  occupation: string;
  experience: string;
  city: string;
  state: string;
  location: string;
  skills: string[];
  bio: string;
  age?: number;
  role: 'worker' | 'admin';
  isVerified: boolean;
  avatarUrl: string;
  createdAt: string;
}

class AuthDataStore {
  public accounts: ArtisanAccount[] = [];
  public currentSessionId: string | null = null;
  private nextSequence: number = 1;

  constructor() {
    // Zero-data clean baseline. No mock accounts.
    this.accounts = [];
    this.currentSessionId = null;
    this.nextSequence = 1;
  }

  // Generate strictly sequential 7-digit ID starting from 0000001
  private getNextArtisanId(): { artisanId: string; numericId: string } {
    const num = this.nextSequence;
    this.nextSequence += 1;
    const numericId = String(num).padStart(7, '0'); // "0000001"
    const artisanId = `KT-ART-${numericId}`;         // "KT-ART-0000001"
    return { artisanId, numericId };
  }

  public register(data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    occupation?: string;
    experience?: string;
    city?: string;
    state?: string;
    skills?: string[];
    age?: number;
    bio?: string;
  }): ArtisanAccount {
    const existing = this.accounts.find(
      (a) => a.email.toLowerCase() === data.email.trim().toLowerCase()
    );
    if (existing) {
      throw new Error(`An account with email ${data.email} already exists.`);
    }

    const { artisanId, numericId } = this.getNextArtisanId();
    const city = data.city?.trim() || 'Jaipur';
    const state = data.state?.trim() || 'Rajasthan';
    const location = `${city}, ${state}`;
    const skills = Array.isArray(data.skills) ? data.skills : [];

    const newAccount: ArtisanAccount = {
      id: `usr-${Date.now()}`,
      artisanId,
      numericId,
      fullName: data.fullName.trim(),
      email: data.email.trim().toLowerCase(),
      phone: data.phone.trim(),
      password: data.password,
      occupation: data.occupation?.trim() || 'Carpenter',
      experience: data.experience?.trim() || '3 Years',
      city,
      state,
      location,
      age: data.age,
      skills,
      bio: data.bio?.trim() || `Professional ${data.occupation || 'Carpenter'} based in ${location}.`,
      role: 'worker',
      isVerified: false,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.fullName.trim())}`,
      createdAt: new Date().toISOString(),
    };

    this.accounts.unshift(newAccount);
    this.currentSessionId = newAccount.artisanId;

    return newAccount;
  }

  public login(identifier: string, password: string): ArtisanAccount | { role: 'admin'; fullName: string; email: string } {
    const idClean = identifier.trim().toLowerCase();

    // 1. Check for Admin login
    if (adminCredentialsMatch(idClean, password)) {
      return {
        role: 'admin',
        fullName: 'KaushalTrace Administrator',
        email: 'admin@kaushaltrace.org',
      };
    }

    // 2. Check for Artisan login by:
    //    a) Email
    //    b) Full Artisan ID (e.g. "KT-ART-0000001")
    //    c) Numeric 7-digit ID (e.g. "0000001")
    const found = this.accounts.find(
      (a) =>
        a.email.toLowerCase() === idClean ||
        a.artisanId.toLowerCase() === idClean ||
        a.numericId.toLowerCase() === idClean ||
        // Also support entering numeric part without leading zeros (e.g. "1")
        a.numericId === idClean.padStart(7, '0')
    );

    if (!found) {
      throw new Error('Invalid Email/Artisan ID or password.');
    }

    if (found.password !== password) {
      throw new Error('Invalid Email/Artisan ID or password.');
    }

    this.currentSessionId = found.artisanId;
    return found;
  }

  public getCurrentUser(sessionToken?: string): ArtisanAccount | null {
    const token = sessionToken?.trim() || this.currentSessionId;
    if (token) {
      const found = this.accounts.find((a) => a.artisanId === token || a.id === token);
      if (found) return found;
    }
    return null;
  }

  public getAccountById(id: string): ArtisanAccount | null {
    if (!id) return null;
    const cleanId = id.trim().toLowerCase();
    return (
      this.accounts.find(
        (a) =>
          a.artisanId.toLowerCase() === cleanId ||
          a.id.toLowerCase() === cleanId ||
          a.numericId.toLowerCase() === cleanId ||
          a.email.toLowerCase() === cleanId
      ) || null
    );
  }

  public setCurrentSession(artisanId: string): boolean {
    const found = this.accounts.find((a) => a.artisanId === artisanId);
    if (found) {
      this.currentSessionId = found.artisanId;
      return true;
    }
    return false;
  }

  public verifyAccount(artisanId: string, isVerified: boolean = true): ArtisanAccount | null {
    const acc = this.accounts.find((a) => a.artisanId === artisanId || a.id === artisanId);
    if (acc) {
      acc.isVerified = isVerified;
      return acc;
    }
    return null;
  }

  public deleteAccount(artisanId: string): boolean {
    if (!artisanId) return false;
    const cleanId = artisanId.trim().toLowerCase();
    const idx = this.accounts.findIndex(
      (a) =>
        a.artisanId.toLowerCase() === cleanId ||
        a.id.toLowerCase() === cleanId ||
        a.numericId.toLowerCase() === cleanId ||
        a.email.toLowerCase() === cleanId
    );
    if (idx !== -1) {
      const removed = this.accounts.splice(idx, 1)[0];
      if (this.currentSessionId && (this.currentSessionId.toLowerCase() === cleanId || this.currentSessionId === removed.artisanId)) {
        this.currentSessionId = null;
      }
      return true;
    }
    return false;
  }

  public logout(): void {
    this.currentSessionId = null;
  }
}

declare global {
  var __AUTH_STORE__: AuthDataStore | undefined;
}

if (!global.__AUTH_STORE__) {
  global.__AUTH_STORE__ = new AuthDataStore();
}

export const AuthService = global.__AUTH_STORE__;
