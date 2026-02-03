import { apiClient } from '@/lib/api';
import type { Course, PaginatedResponse } from '@/types/api';

// =============================================
// COURSES SERVICE
// =============================================

export const coursesService = {
  /**
   * GET /api/courses
   * Danh sách khóa học có phân trang
   */
  getAll: async (page: number = 1): Promise<PaginatedResponse<Course>> => {
    return apiClient.get<PaginatedResponse<Course>>(`/courses?page=${page}`);
  },

  /**
   * GET /api/courses/featured
   * Danh sách khóa học nổi bật
   */
  getFeatured: async (): Promise<Course[]> => {
    return apiClient.get<Course[]>('/courses/featured');
  },

  /**
   * GET /api/courses/{slug}
   * Chi tiết khóa học theo slug
   */
  getBySlug: async (slug: string): Promise<Course> => {
    return apiClient.get<Course>(`/courses/${slug}`);
  },
};
