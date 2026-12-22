import { NavLink, Outlet, ScrollRestoration } from 'react-router';
import { useFavorites } from '../features/favorites/FavoritesContext.jsx';
import { useTheme } from '../features/theme/ThemeContext.jsx';

export default function RootLayout() {
  const { ids } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app">
      <header className="header">
        <NavLink to="/" className="brand">ShowShelf</NavLink>
        <nav aria-label="Main">
          <NavLink to="/" end>Browse</NavLink>
          <NavLink to="/search">Search</NavLink>
          <NavLink to="/favorites">Favorites ({ids.length})</NavLink>
        </nav>
        <button type="button" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        Data from <a href="https://www.tvmaze.com">TVmaze</a>, licensed under{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
      </footer>
      <ScrollRestoration />
    </div>
  );
}
