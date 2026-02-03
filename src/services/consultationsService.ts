import { apiClient } from '@/lib/api';
import type { Consultation, ConsultationCreateData, PaginatedResponse, ApiSuccessResponse } from '@/types/api';

// =============================================
// CONSULTATIONS SERVICE
// =============================================

export const consultationsService = {
  /**
   * POST /api/consultations
   * Tạo đăng ký tư vấn mới
   */
  create: async (data: ConsultationCreateData): Promise<ApiSuccessResponse<Consultation>> => {
    return apiClient.post<ApiSuccessResponse<Consultation>>('/consultations', data);
  },

  /**
   * GET /api/consultations
   * Danh sách đăng ký tư vấn (admin)
   */
  getAll: async (page: number = 1): Promise<PaginatedResponse<Consultation>> => {
    return apiClient.get<PaginatedResponse<Consultation>>(`/consultations?page=${page}`);
  },

  /**
   * GET /api/consultations/{id}
   * Chi tiết đăng ký tư vấn
   */
  getById: async (id: number): Promise<Consultation> => {
    return apiClient.get<Consultation>(`/consultations/${id}`);
  },
};
