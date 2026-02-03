import { apiClient } from '@/lib/api';
import type { Post, PaginatedResponse } from '@/types/api';

// =============================================
// POSTS SERVICE
// =============================================

export const postsService = {
  /**
   * GET /api/posts
   * Danh sách bài viết có phân trang
   */
  getAll: async (page: number = 1): Promise<PaginatedResponse<Post>> => {
    return apiClient.get<PaginatedResponse<Post>>(`/posts?page=${page}`);
  },

  /**
   * GET /api/posts/{slug}
   * Chi tiết bài viết theo slug
   */
  getBySlug: async (slug: string): Promise<Post> => {
    return apiClient.get<Post>(`/posts/${slug}`);
  },

  /**
   * GET /api/posts/featured
   * Danh sách bài viết nổi bật
   */
  getFeatured: async (): Promise<Post[]> => {
    return apiClient.get<Post[]>('/posts/featured');
  },
};
