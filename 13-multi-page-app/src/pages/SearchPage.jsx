import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';
import ShowGrid from '../features/shows/ShowGrid.jsx';
import { showSearchQuery } from '../features/shows/queries.js';
import { useDebounce } from '../shared/hooks/useDebounce.js';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle.js';
import { LoadError, Loading } from '../shared/ui/QueryState.jsx';

export default function SearchPage() {
  // The URL is the state: a search can be shared, bookmarked and reloaded.
  const [searchParams, setSearchParams] = useSearchParams();
  const text = searchParams.get('q') ?? '';
  const query = useDebounce(text.trim(), 300);
  const { data: shows, isLoading, isError, error, refetch } = useQuery({
    ...showSearchQuery(query),
    placeholderData: keepPreviousData,
  });
  useDocumentTitle(query ? `${query} · ShowShelf` : 'Search · ShowShelf');

  function handleChange(event) {
    const next = event.target.value;
    setSearchParams(next === '' ? {} : { q: next }, { replace: true });
  }

  return (
    <>
      <h1>Search</h1>
      <label htmlFor="search">Show name</label>
      <input id="search" type="search" value={text} onChange={handleChange} />
      {query === '' && <p className="muted">Type a name to search.</p>}
      {isLoading && <Loading label="Searching…" />}
      {isError && <LoadError error={error} onRetry={refetch} />}
      {query !== '' && shows?.length === 0 && <p>No shows match “{query}”.</p>}
      {query !== '' && shows?.length > 0 && <ShowGrid shows={shows} />}
    </>
  );
}
