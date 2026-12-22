import { useRef, useState } from 'react';
import ConfirmDialog from './ConfirmDialog.tsx';

const START = ['Buy milk', 'Call Asha', 'Book flights'];

export default function Notes() {
  const [notes, setNotes] = useState(START);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);

  function handleConfirm() {
    setNotes(notes.filter((note) => note !== toDelete));
    setMessage(`Deleted ${toDelete}`);
  }

  function handleClose() {
    setToDelete(null);
    // The dialog gives focus back to the button that opened it. After a delete
    // that button is gone and focus is lost, so we give it a new home.
    if (document.activeElement === document.body) headingRef.current?.focus();
  }

  return (
    <section aria-labelledby="notes-heading">
      <h2 id="notes-heading" ref={headingRef} tabIndex={-1}>Notes</h2>
      <ul>
        {notes.map((note) => (
          <li key={note}>
            {note}{' '}
            <button type="button" aria-label={`Delete ${note}`} onClick={() => setToDelete(note)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      {/* Always in the page, so screen readers notice when the text changes. */}
      <p role="status">{message}</p>
      <ConfirmDialog
        title={`Delete ${toDelete ?? 'note'}?`}
        isOpen={toDelete !== null}
        onConfirm={handleConfirm}
        onClose={handleClose}
      />
    </section>
  );
}
