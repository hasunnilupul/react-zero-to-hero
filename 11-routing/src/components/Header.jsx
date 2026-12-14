import { Link, NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import UserMenu from './UserMenu.jsx';

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="header">
      <h1>
        <Link to="/">Task Tracker</Link>
      </h1>
      {user !== null && (
        // NavLink adds aria-current="page" (and an "active" class) to the link
        // that matches the URL. "Tasks" also stays active on /tasks/:taskId.
        <nav className="nav" aria-label="Main">
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/summary">Summary</NavLink>
        </nav>
      )}
      <div className="header-actions">
        <UserMenu />
        <ThemeToggle />
      </div>
    </header>
  );
}
