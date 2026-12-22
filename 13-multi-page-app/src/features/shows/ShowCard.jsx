import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router';
import FavoriteButton from '../favorites/FavoriteButton.jsx';
import { showQuery } from './queries.js';

export default function ShowCard({ show }) {
  const queryClient = useQueryClient();
  const prefetch = () => queryClient.prefetchQuery(showQuery(show.id));

  return (
    <li className="card">
      <Link to={`/shows/${show.id}`} onMouseEnter={prefetch} onFocus={prefetch}>
        {show.image ? (
          <img src={show.image.medium} alt="" loading="lazy" width="210" height="295" />
        ) : (
          <div className="no-image">No poster</div>
        )}
        <h3>{show.name}</h3>
      </Link>
      <p className="muted">{show.genres.join(', ') || 'No genre'}</p>
      <FavoriteButton show={show} />
    </li>
  );
}
