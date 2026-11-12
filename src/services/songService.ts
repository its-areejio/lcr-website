import { apiRequest } from './apiClient';

export function getCurrentSong(): Promise<Response> {
  return apiRequest('/api/public/songs/now');
}

export function getRecentSongs(limit?: number, skip?: number): Promise<Response> {
  const params = new URLSearchParams();

  if (limit !== undefined) {
    params.set('limit', String(limit));
  }

  if (skip !== undefined) {
    params.set('skip', String(skip));
  }

  const queryString = params.toString();
  return apiRequest(`/api/public/songs/recent${queryString ? `?${queryString}` : ''}`);
}
