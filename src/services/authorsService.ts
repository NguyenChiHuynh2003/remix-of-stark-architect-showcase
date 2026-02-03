import { apiClient } from '@/lib/api';
import type { Author, Post, PaginatedResponse } from '@/types/api';

// =============================================
// AUTHORS SERVICE
// =============================================

export const authorsService = {
  /**
   * GET /api/authors
   * Danh sách tất cả tác giả
   */
  getAll: async (): Promise<Author[]> => {
    return apiClient.get<Author[]>('/authors');
  },

  /**
   * GET /api/authors/{id}
   * Chi tiết tác giả
   */
  getById: async (id: number): Promise<Author> => {
    return apiClient.get<Author>(`/authors/${id}`);
  },

  /**
   * GET /api/authors/{id}/posts
   * Danh sách bài viết của tác giả
   */
  getPosts: async (id: number, page: number = 1): Promise<PaginatedResponse<Post>> => {
    return apiClient.get<PaginatedResponse<Post>>(`/authors/${id}/posts?page=${page}`);
  },
};
