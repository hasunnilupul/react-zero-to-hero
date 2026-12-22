import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { reportError, startMonitoring } from './monitoring.ts';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Missing #root element.');

// A stable, anonymous id for flags. Use the real user id once people sign in.
function getUserId() {
  try {
    const id = localStorage.getItem('anonymous-id') ?? crypto.randomUUID();
    localStorage.setItem('anonymous-id', id);
    return id;
  } catch {
    return 'anonymous';
  }
}

createRoot(root, {
  onCaughtError: (error) => reportError('react-caught', error),
  onUncaughtError: (error) => reportError('react-uncaught', error),
}).render(
  <StrictMode>
    <App userId={getUserId()} />
  </StrictMode>,
);

startMonitoring().catch((error: unknown) => console.error('Monitoring did not start', error));
