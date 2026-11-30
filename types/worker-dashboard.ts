export interface WorkerDashboardStats {
  profileName: string;
  fullName: string;
  avatarUrl: string;
  occupation: string;
  isVerified?: boolean;
  artisanId?: string;
  email?: string;
  phone?: string;
  totalEarnings: number;
  recordsCount: number;
  verifiedSkillsCount: number;
  appointmentsCount: number;
  activeProjects: Array<{ id: string; title: string; desc: string; progress: number; status: string; image?: string }>;
  performanceBreakdown: Array<{ name: string; pct: number; color: string; count?: number }>;
  upcomingAppointments: Array<{ id: string; title: string; dateMonth?: string; dateDay?: string; dateStr: string; loc: string; time: string; client?: string }>;
  recentMessages: Array<{ id: string; sender: string; initials: string; initialsBg?: string; time: string; text: string; unread: boolean }>;
}
