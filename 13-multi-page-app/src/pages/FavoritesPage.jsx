import { useQueries } from '@tanstack/react-query';
import { Link } from 'react-router';
import { useFavorites } from '../features/favorites/FavoritesContext.jsx';
import ShowGrid from '../features/shows/ShowGrid.jsx';
import { showQuery } from '../features/shows/queries.js';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle.js';
import { LoadError, Loading } from '../shared/ui/QueryState.jsx';

export default function FavoritesPage() {
  const { ids } = useFavorites();
  const results = useQueries({ queries: ids.map((id) => showQuery(id)) });
  useDocumentTitle('Favorites · ShowShelf');

  if (ids.length === 0) {
    return (
      <>
        <h1>Favorites</h1>
        <p>
          Nothing saved yet. <Link to="/">Find a show</Link>.
        </p>
      </>
    );
  }

  const shows = results.flatMap((result) => result.data ?? []);
  const failed = results.filter((result) => result.isError);

  return (
    <>
      <h1>Favorites</h1>
      {results.some((result) => result.isPending) && <Loading />}
      {failed.length > 0 && (
        <LoadError
          error={new Error(`${failed.length} of ${ids.length} shows could not be loaded.`)}
          onRetry={() => failed.forEach((result) => result.refetch())}
        />
      )}
      <ShowGrid shows={shows} />
    </>
  );
}
