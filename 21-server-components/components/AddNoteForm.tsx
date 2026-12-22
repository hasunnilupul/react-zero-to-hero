'use client';

import { useActionState } from 'react';
import { addNote } from '@/app/actions';

export default function AddNoteForm() {
  const [state, formAction, isPending] = useActionState(addNote, { error: null, savedCount: 0 });

  return (
    <form action={formAction}>
      <label>
        Title <input name="title" />
      </label>
      <label>
        Text <input name="body" />
      </label>
      <button type="submit" disabled={isPending}>{isPending ? 'Saving…' : 'Add note'}</button>
      {state.error && <p role="alert">{state.error}</p>}
      {state.savedCount > 0 && !state.error && <p role="status">Saved.</p>}
    </form>
  );
}
