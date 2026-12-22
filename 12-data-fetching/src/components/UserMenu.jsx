import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext.jsx';

export default function UserMenu() {
  const { user, logout } = useAuth();
  const queryClient = useQueryClient();

  if (user === null) return null;

  function handleLogout() {
    logout();
    // The next person to sign in must not see this person's cached data.
    queryClient.clear();
  }

  return (
    <span className="user-menu">
      Signed in as <strong>{user}</strong>
      <button type="button" onClick={handleLogout}>Log out</button>
    </span>
  );
}
