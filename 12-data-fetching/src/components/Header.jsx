import { useIsFetching } from '@tanstack/react-query';
import { Link, NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import UserMenu from './UserMenu.jsx';

export default function Header() {
  const { user } = useAuth();
  // How many queries are fetching right now, anywhere in the app.
  const fetchingCount = useIsFetching();

  return (
    <header className="header">
      <h1>
        <Link to="/">Task Tracker</Link>
      </h1>
      {user !== null && (
        <nav className="nav" aria-label="Main">
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/summary">Summary</NavLink>
        </nav>
      )}
      <div className="header-actions">
        {fetchingCount > 0 && (
          <span className="syncing" role="status">Syncing…</span>
        )}
        <UserMenu />
        <ThemeToggle />
      </div>
    </header>
  );
}
