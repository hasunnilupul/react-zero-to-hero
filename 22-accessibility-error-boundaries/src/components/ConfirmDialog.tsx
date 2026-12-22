import { useEffect, useId, useRef } from 'react';

type Props = { title: string; isOpen: boolean; onConfirm: () => void; onClose: () => void };

// The native <dialog> blocks the page behind it, closes on Escape and gives focus
// back when it closes.
export default function ConfirmDialog({ title, isOpen, onConfirm, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog === null) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog ref={ref} aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId}>{title}</h2>
      <button type="button" onClick={onClose}>Cancel</button>{' '}
      <button
        type="button"
        onClick={() => {
          onConfirm();
          onClose();
        }}
      >
        Delete
      </button>
    </dialog>
  );
}
