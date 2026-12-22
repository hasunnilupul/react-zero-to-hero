const BASE_URL = 'https://api.tvmaze.com';

export class HttpError extends Error {
  constructor(status) {
    super(status === 429 ? 'Too many requests. Wait a moment.' : `Request failed (${status})`);
    this.name = 'HttpError';
    this.status = status;
  }
}

export async function getJson(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal });
  if (!response.ok) throw new HttpError(response.status);
  return response.json();
}

// 4xx errors will not improve by asking again, except 429: "slow down".
export function shouldRetry(failureCount, error) {
  const isClientError = error instanceof HttpError && error.status < 500;
  if (isClientError && error.status !== 429) return false;
  return failureCount < 3;
}
