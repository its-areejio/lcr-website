import { apiRequest } from './apiClient';

export function getArticles(): Promise<Response> {
  return apiRequest('/api/public/article');
}

export function getArticle(slug: string): Promise<Response> {
  return apiRequest(`/api/public/article/${encodeURIComponent(slug)}`);
}
