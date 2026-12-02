import { useAuth } from '../context/AuthContext.jsx';
import LoginForm from './LoginForm.jsx';

// Shows its children only to a signed-in user. Everyone else sees the login form.
export default function RequireAuth({ children }) {
  const { user } = useAuth();
  return user === null ? <LoginForm /> : children;
}
