export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string | null;
}

export interface CreatorSummary {
  id: string;
  name: string;
}

export interface LessonSummary {
  id: string;
  title: string;
  description?: string | null;
  duration?: number | null;
  videoUrl?: string | null;
  pdfUrl?: string | null;
  order: number;
  isPreview: boolean;
  published: boolean;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail?: string | null;
  isPremium: boolean;
  published: boolean;
  estimatedHours?: number | null;
  category: Category;
  creator: CreatorSummary;
  lessons?: LessonSummary[];
  _count?: {
    lessons: number;
  };
}

export interface MembershipSummary {
  id: string;
  status: string;
  startsAt?: string | null;
  expiresAt?: string | null;
}

export interface DashboardSummary {
  users: number;
  categories: number;
  courses: number;
  unpublishedCourses: number;
  lessons: number;
  pendingPayments: number;
  approvedPayments: number;
  activeMemberships: number;
  pendingMemberships: number;
  expiredMemberships: number;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

export interface Payment {
  id: string;
  amount: number;
  months: number;
  reference?: string | null;
  status: string;
  user?: UserProfile;
}
