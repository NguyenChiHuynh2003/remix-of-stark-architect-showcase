// =============================================
// CENTRALIZED SERVICES EXPORT
// =============================================

export { authorsService } from './authorsService';
export { categoriesService } from './categoriesService';
export { postsService } from './postsService';
export { instructorsService } from './instructorsService';
export { coursesService } from './coursesService';
export { consultationsService } from './consultationsService';
export { contactsService } from './contactsService';

// Re-export types for convenience
export type {
  Author,
  Category,
  Post,
  Instructor,
  Course,
  CourseFeature,
  CourseCurriculum,
  CourseCurriculumItem,
  Consultation,
  ConsultationCreateData,
  Contact,
  ContactCreateData,
  PaginatedResponse,
  ApiSuccessResponse,
  ApiErrorResponse,
} from '@/types/api';
