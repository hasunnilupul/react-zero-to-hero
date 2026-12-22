import { useEffect, useState } from 'react';
import { type Flags, isEnabled, loadFlags } from './flags.ts';
import { reportError } from './monitoring.ts';

export default function App({ userId }: { userId: string }) {
  const [flags, setFlags] = useState<Flags>({});

  useEffect(() => {
    loadFlags().then(setFlags);
  }, []);

  return (
    <main>
      <h1>{isEnabled(flags, 'new-greeting', userId) ? 'Good to see you!' : 'Hello'}</h1>
      <p>Environment: {import.meta.env.VITE_APP_ENV ?? 'development'}</p>
      <button type="button" onClick={() => reportError('demo', new Error('Test error'))}>
        Send a test error
      </button>
    </main>
  );
}
