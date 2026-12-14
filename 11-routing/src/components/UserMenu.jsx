import { useAuth } from '../context/AuthContext.jsx';

export default function UserMenu() {
  const { user, logout } = useAuth();

  if (user === null) return null;

  return (
    <span className="user-menu">
      Signed in as <strong>{user}</strong>
      <button type="button" onClick={logout}>Log out</button>
    </span>
  );
}
