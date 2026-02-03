import { apiClient } from '@/lib/api';
import type { Category, Post, PaginatedResponse } from '@/types/api';

// =============================================
// CATEGORIES SERVICE
// =============================================

export const categoriesService = {
  /**
   * GET /api/categories
   * Danh sách tất cả danh mục
   */
  getAll: async (): Promise<Category[]> => {
    return apiClient.get<Category[]>('/categories');
  },

  /**
   * GET /api/categories/{slug}
   * Chi tiết danh mục theo slug
   */
  getBySlug: async (slug: string): Promise<Category> => {
    return apiClient.get<Category>(`/categories/${slug}`);
  },

  /**
   * GET /api/categories/{slug}/posts
   * Danh sách bài viết theo danh mục
   */
  getPosts: async (slug: string, page: number = 1): Promise<PaginatedResponse<Post>> => {
    return apiClient.get<PaginatedResponse<Post>>(`/categories/${slug}/posts?page=${page}`);
  },
};
