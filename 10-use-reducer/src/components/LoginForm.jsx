import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginForm() {
  const { login } = useAuth();
  const [name, setName] = useState('');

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
