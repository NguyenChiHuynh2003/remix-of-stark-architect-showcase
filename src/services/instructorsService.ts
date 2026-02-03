import { apiClient } from '@/lib/api';
import type { Instructor, Course, PaginatedResponse } from '@/types/api';

// =============================================
// INSTRUCTORS SERVICE
// =============================================

export const instructorsService = {
  /**
   * GET /api/instructors
   * Danh sách tất cả giảng viên
   */
  getAll: async (): Promise<Instructor[]> => {
    return apiClient.get<Instructor[]>('/instructors');
  },

  /**
   * GET /api/instructors/{id}
   * Chi tiết giảng viên
   */
  getById: async (id: number): Promise<Instructor> => {
    return apiClient.get<Instructor>(`/instructors/${id}`);
  },

  /**
   * GET /api/instructors/{id}/courses
   * Danh sách khóa học của giảng viên
   */
  getCourses: async (id: number, page: number = 1): Promise<PaginatedResponse<Course>> => {
    return apiClient.get<PaginatedResponse<Course>>(`/instructors/${id}/courses?page=${page}`);
  },
};
