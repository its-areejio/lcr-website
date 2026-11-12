import { apiRequest } from './apiClient';

export function getShows(): Promise<Response> {
  return apiRequest('/api/public/show');
}

export function getShow(slug: string): Promise<Response> {
  return apiRequest(`/api/public/show/${encodeURIComponent(slug)}`);
}

export function getCurrentShow(): Promise<Response> {
  return apiRequest('/api/public/currentshow');
}
