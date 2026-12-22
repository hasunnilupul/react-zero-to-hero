import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router';
import FavoriteButton from '../features/favorites/FavoriteButton.jsx';
import { plainText } from '../features/shows/plainText.js';
import { showQuery } from '../features/shows/queries.js';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle.js';
import { LoadError, Loading } from '../shared/ui/QueryState.jsx';

export default function ShowPage() {
  const { showId } = useParams();
  const { data: show, isPending, isError, error, refetch } = useQuery(showQuery(showId));
  useDocumentTitle(show ? `${show.name} · ShowShelf` : 'Show · ShowShelf');

  if (isPending) return <Loading label="Loading show…" />;
  if (isError && error.status === 404) {
    return (
      <>
        <h1>Show not found</h1>
        <Link to="/">Back to browse</Link>
      </>
    );
  }
  if (!show) return <LoadError error={error} onRetry={refetch} />;

  const cast = show._embedded.cast.slice(0, 8);

  return (
    <article className="show">
      {show.image && <img src={show.image.medium} alt="" width="210" height="295" />}
      <div>
        <h1>{show.name}</h1>
        <p className="muted">
          {[show.premiered?.slice(0, 4), show.status, show.genres.join(', ')]
            .filter(Boolean)
            .join(' · ')}
        </p>
        <FavoriteButton show={show} />
        <p>{plainText(show.summary) || 'No summary yet.'}</p>
        {cast.length > 0 && (
          <>
            <h2>Cast</h2>
            <ul>
              {cast.map(({ person, character }) => (
                <li key={`${person.id}-${character.id}`}>
                  {person.name} as {character.name}
                </li>
              ))}
            </ul>
          </>
        )}
        <a href={show.url}>View on TVmaze</a>
      </div>
    </article>
  );
}
