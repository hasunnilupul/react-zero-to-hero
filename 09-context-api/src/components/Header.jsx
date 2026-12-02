import ThemeToggle from './ThemeToggle.jsx';
import UserMenu from './UserMenu.jsx';

// Notice what Header does NOT take: no theme prop, no user prop, no callbacks.
// It just places the two components that need them. Both read from context.
export default function Header() {
  return (
    <header className="header">
      <h1>Task Tracker</h1>
      <div className="header-actions">
        <UserMenu />
        <ThemeToggle />
      </div>
    </header>
  );
}
