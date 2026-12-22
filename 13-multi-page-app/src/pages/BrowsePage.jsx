import { useInfiniteQuery } from '@tanstack/react-query';
import ShowGrid from '../features/shows/ShowGrid.jsx';
import { showListQuery } from '../features/shows/queries.js';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle.js';
import { LoadError, Loading } from '../shared/ui/QueryState.jsx';

export default function BrowsePage() {
  const { data, isPending, isError, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(showListQuery());
  useDocumentTitle('Browse · ShowShelf');

  if (isPending) return <Loading label="Loading shows…" />;
  if (isError && !data) return <LoadError error={error} onRetry={refetch} />;

  return (
    <>
      <h1>Browse</h1>
      <ShowGrid shows={data.pages.flat()} />
      {isError && <LoadError error={error} onRetry={() => fetchNextPage()} />}
      {hasNextPage && (
        <button type="button" disabled={isFetchingNextPage} onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? 'Loading…' : 'Load more'}
        </button>
      )}
    </>
  );
}
