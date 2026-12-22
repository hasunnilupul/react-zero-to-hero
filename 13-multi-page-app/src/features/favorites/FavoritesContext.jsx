import { createContext, use, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../../shared/hooks/useLocalStorage.js';
import { isIdList, toggleId } from './favorites.js';

const FavoritesContext = createContext(null);

// We store ids only. Names and posters are server data, so they stay in the query cache.
export function FavoritesProvider({ children }) {
  const [ids, setIds] = useLocalStorage('showshelf-favorites', [], isIdList);

  const toggle = useCallback((id) => setIds((current) => toggleId(current, id)), [setIds]);
  const value = useMemo(() => ({ ids, toggle }), [ids, toggle]);

  return <FavoritesContext value={value}>{children}</FavoritesContext>;
}

export function useFavorites() {
  const context = use(FavoritesContext);
  if (context === null) throw new Error('useFavorites must be used inside a <FavoritesProvider>.');
  return context;
}
