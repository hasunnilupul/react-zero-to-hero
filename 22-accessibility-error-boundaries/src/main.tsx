import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles.css';

const root = document.getElementById('root');
if (root === null) throw new Error('Missing #root element.');

// One place to report every error React sees. Send it to a service in a real app.
const report = (kind: string) => (error: unknown) => console.error(`[report] ${kind}`, error);

createRoot(root, {
  onCaughtError: report('caught by a boundary'),
  onUncaughtError: report('uncaught'),
}).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
