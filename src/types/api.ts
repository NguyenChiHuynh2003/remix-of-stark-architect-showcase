// =============================================
// BASE TYPES
// =============================================

export interface PaginatedResponse<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

// =============================================
// AUTHOR
// =============================================

export interface Author {
  id: number;
  name: string;
  slug?: string;
  avatar?: string;
  bio?: string;
  posts_count?: number;
  created_at: string;
  updated_at: string;
}

// =============================================
// CATEGORY
// =============================================

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  posts_count?: number;
  created_at: string;
  updated_at: string;
}

// =============================================
// POST
// =============================================

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  thumbnail?: string;
  featured: boolean;
  published_at: string | null;
  category_id: number;
  author_id: number;
  category?: Category;
  author?: Author;
  created_at: string;
  updated_at: string;
}

// =============================================
// INSTRUCTOR
// =============================================

export interface Instructor {
  id: number;
  name: string;
  title?: string;
  avatar?: string;
  bio?: string;
  courses_count?: number;
  created_at: string;
  updated_at: string;
}

// =============================================
// COURSE
// =============================================

export interface Course {
  id: number;
  name: string;
  slug: string;
  level?: string;
  description?: string;
  full_description?: string;
  duration?: string;
  schedule?: string;
  students_count?: number;
  rating?: number;
  price?: number;
  image?: string;
  featured: boolean;
  max_students?: number;
  instructor_id: number;
  instructor?: Instructor;
  features?: CourseFeature[];
  curriculums?: CourseCurriculum[];
  created_at: string;
  updated_at: string;
}

export interface CourseFeature {
  id: number;
  course_id: number;
  content: string;
  sort_order?: number;
  created_at: string;
  updated_at: string;
}

export interface CourseCurriculum {
  id: number;
  course_id: number;
  title: string;
  description?: string;
  sort_order?: number;
  items?: CourseCurriculumItem[];
  created_at: string;
  updated_at: string;
}

export interface CourseCurriculumItem {
  id: number;
  curriculum_id: number;
  content: string;
  sort_order?: number;
  created_at: string;
  updated_at: string;
}

// =============================================
// CONSULTATION
// =============================================

export interface Consultation {
  id: number;
  full_name: string;
  phone: string;
  email?: string;
  message?: string;
  course_id?: number;
  course?: Course;
  status: 'new' | 'contacted' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface ConsultationCreateData {
  full_name: string;
  phone: string;
  email?: string;
  message?: string;
  course_id?: number;
  recaptcha_token?: string;
}

// =============================================
// CONTACT
// =============================================

export interface Contact {
  id: number;
  name: string;
  phone: string;
  email?: string;
  message: string;
  created_at: string;
  updated_at: string;
}

export interface ContactCreateData {
  name: string;
  phone: string;
  email?: string;
  message: string;
  recaptcha_token?: string;
}

// =============================================
// API RESPONSE TYPES
// =============================================

export interface ApiSuccessResponse<T> {
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}
