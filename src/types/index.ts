/**
 * Core type definitions for the Mr Shady platform
 */

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: "student" | "instructor" | "admin";
  createdAt: string;
  updatedAt?: string;
}

export interface UserProfile extends User {
  bio?: string;
  website?: string;
  socialLinks?: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
  enrolledCourses: string[];
  completedCourses: string[];
}

// Course types
export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  previewVideo?: string;
  instructor: Instructor;
  price: number;
  salePrice?: number;
  level: "beginner" | "intermediate" | "advanced";
  category: string;
  tags: string[];
  duration: number; // in seconds
  lessonCount: number;
  enrollmentCount: number;
  rating: number;
  reviewCount: number;
  syllabus: Module[];
  requirements: string[];
  learningOutcomes: string[];
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CourseCard = Pick<
  Course,
  | "id"
  | "slug"
  | "title"
  | "shortDescription"
  | "thumbnail"
  | "price"
  | "salePrice"
  | "level"
  | "duration"
  | "lessonCount"
  | "rating"
  | "reviewCount"
  | "instructor"
>;

export interface Module {
  id: string;
  title: string;
  description?: string;
  lessons: Lesson[];
  duration: number;
  order: number;
}

export interface Lesson {
  id: string;
  title: string;
  description?: string;
  type: "video" | "text" | "quiz" | "assignment";
  duration: number; // in seconds
  videoUrl?: string;
  content?: string;
  resources?: Resource[];
  order: number;
  isFree: boolean;
}

export interface Resource {
  id: string;
  title: string;
  type: "pdf" | "code" | "link" | "file";
  url: string;
  size?: number;
}

export interface Instructor {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  title: string;
}

// Progress types
export interface CourseProgress {
  courseId: string;
  userId: string;
  completedLessons: string[];
  currentLessonId?: string;
  progressPercentage: number;
  lastAccessedAt: string;
  startedAt: string;
  completedAt?: string;
}

export interface LessonProgress {
  lessonId: string;
  userId: string;
  completed: boolean;
  watchedSeconds: number;
  completedAt?: string;
}

// Enrollment types
export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  course?: Course;
  purchasedAt: string;
  enrolledAt: string;
  expiresAt?: string;
  status: "active" | "expired" | "refunded";
  progress: number; // 0-100 percentage
}

// Review types
export interface Review {
  id: string;
  userId: string;
  user: Pick<User, "id" | "name" | "avatar">;
  courseId: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

// Payment types
export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: "pending" | "completed" | "failed" | "refunded";
  paymentMethod: string;
  courseId?: string;
  subscriptionId?: string;
  createdAt: string;
}

export interface Invoice {
  id: string;
  paymentId: string;
  userId: string;
  amount: number;
  currency: string;
  status: "paid" | "unpaid" | "void";
  items: InvoiceItem[];
  createdAt: string;
  paidAt?: string;
}

export interface InvoiceItem {
  description: string;
  amount: number;
  quantity: number;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  actionUrl?: string;
  createdAt: string;
}

// Analytics types (for admin dashboard)
export interface DashboardStats {
  totalRevenue: number;
  totalStudents: number;
  totalCourses: number;
  totalEnrollments: number;
  revenueGrowth: number;
  studentGrowth: number;
  recentEnrollments: Enrollment[];
  popularCourses: CourseCard[];
}

export interface ChartData {
  label: string;
  value: number;
}

export interface RevenueData {
  date: string;
  revenue: number;
  enrollments: number;
}

// Form types
export interface LoginFormData {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
  };
}

// Filter types
export interface CourseFilters {
  category?: string;
  level?: string;
  priceRange?: [number, number];
  rating?: number;
  search?: string;
  sortBy?: "popular" | "newest" | "price-low" | "price-high" | "rating";
}
