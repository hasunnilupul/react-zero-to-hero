// The only file that knows about URLs and fetch. Everything else calls these.

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// fetch only rejects on network failure. A 404 or 500 still "succeeds", so we
// check `response.ok` ourselves and throw. TanStack Query needs a thrown error.
async function request(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      message = (await response.json()).message ?? message;
    } catch {
      // The body was empty or not JSON: keep the generic message.
    }
    throw new ApiError(message, response.status);
  }

  return response.status === 204 ? null : response.json();
}

// `signal` lets TanStack Query cancel a request nobody is waiting for any more.
export const fetchTasks = (signal) => request('/tasks', { signal });
export const fetchTask = (id, signal) => request(`/tasks/${encodeURIComponent(id)}`, { signal });
export const createTask = (text) =>
  request('/tasks', { method: 'POST', body: JSON.stringify({ text }) });
export const updateTask = (id, patch) =>
  request(`/tasks/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(patch) });
export const deleteTask = (id) =>
  request(`/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' });
