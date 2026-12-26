import { getJson, HttpError } from '../../shared/http.js';

// The show index answers 404 once you go past the last page. That is the
// normal end of the list, so we turn it into an empty page. Page 0 always
// exists: a 404 there means the path is wrong, and that must stay an error.
export async function fetchShowPage(page, signal) {
  try {
    return await getJson(`/shows?page=${page}`, signal);
  } catch (error) {
    if (error instanceof HttpError && error.status === 404 && page > 0) return [];
    throw error;
  }
}

// Search wraps every show as { score, show }. Unwrap it here, once.
export async function searchShows(text, signal) {
  const results = await getJson(`/search/shows?q=${encodeURIComponent(text)}`, signal);
  return results.map((result) => result.show);
}

export const fetchShow = (id, signal) =>
  getJson(`/shows/${encodeURIComponent(id)}?embed=cast`, signal);
