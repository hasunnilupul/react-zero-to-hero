import { useState } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function LoginPage() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [name, setName] = useState('');

  useDocumentTitle('Sign in · Task Tracker');

  // ProtectedLayout stored where the visitor was heading. Only accept a path
  // that starts with a single slash, and fall back to the task list.
  const requested = location.state?.from;
  const from =
    typeof requested === 'string' && requested.startsWith('/') && !requested.startsWith('//')
      ? requested
      : '/tasks';

  // Already signed in (or just signed in): go on to where they were heading.
  if (user !== null) return <Navigate to={from} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    if (name.trim() !== '') login(name);
  }

  return (
    <form className="login" onSubmit={handleSubmit}>
      <h2>Sign in</h2>
      <label htmlFor="name">Your name</label>
      <div className="row">
        <input id="name" value={name} onChange={(event) => setName(event.target.value)} />
        <button type="submit" disabled={name.trim() === ''}>Continue</button>
      </div>
    </form>
  );
}
