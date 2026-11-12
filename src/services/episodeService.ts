import { apiRequest } from './apiClient';

export function getEpisodeTypes(): Promise<Response> {
  return apiRequest('/api/public/episodetypes');
}

export function createEpisode(token: string, episode: unknown): Promise<Response> {
  return apiRequest('/api/utility/episode', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(episode),
  });
}

export function updateEpisode(token: string, id: string, episode: unknown): Promise<Response> {
  return apiRequest(`/api/utility/episode/${encodeURIComponent(id)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(episode),
  });
}
