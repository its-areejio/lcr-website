export async function apiRequest(path: string, options: RequestInit = {}): Promise<Response> {
  const headers = new Headers(options.headers);
  headers.set('Accept', 'application/json');

  const response = await fetch(path, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(`LCR API request failed (${response.status}): ${response.statusText}`);
  }

  return response;
}
