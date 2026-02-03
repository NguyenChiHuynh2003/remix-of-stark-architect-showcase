import { apiClient } from '@/lib/api';
import type { Contact, ContactCreateData, PaginatedResponse, ApiSuccessResponse } from '@/types/api';

// =============================================
// CONTACTS SERVICE
// =============================================

export const contactsService = {
  /**
   * POST /api/contacts
   * Gửi form liên hệ
   */
  create: async (data: ContactCreateData): Promise<ApiSuccessResponse<Contact>> => {
    return apiClient.post<ApiSuccessResponse<Contact>>('/contacts', data);
  },

  /**
   * GET /api/contacts
   * Danh sách liên hệ (admin)
   */
  getAll: async (page: number = 1): Promise<PaginatedResponse<Contact>> => {
    return apiClient.get<PaginatedResponse<Contact>>(`/contacts?page=${page}`);
  },

  /**
   * GET /api/contacts/{id}
   * Chi tiết liên hệ
   */
  getById: async (id: number): Promise<Contact> => {
    return apiClient.get<Contact>(`/contacts/${id}`);
  },
};
