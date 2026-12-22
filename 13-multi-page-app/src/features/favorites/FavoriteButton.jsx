import { useFavorites } from './FavoritesContext.jsx';

export default function FavoriteButton({ show }) {
  const { ids, toggle } = useFavorites();
  const isFavorite = ids.includes(show.id);

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={`Favorite ${show.name}`}
      onClick={() => toggle(show.id)}
    >
      {isFavorite ? '★ Saved' : '☆ Save'}
    </button>
  );
}
