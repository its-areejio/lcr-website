const API_PROXY_PATH = '/lcr-api';

export function apiUrl(path: string): string {
  return `${API_PROXY_PATH}/${path.replace(/^\/+/, '')}`;
}
