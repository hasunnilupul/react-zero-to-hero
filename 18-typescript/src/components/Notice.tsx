import type { ReactNode } from 'react';

// Either it can be dismissed and needs a handler, or it cannot and must not have one.
type NoticeProps = { children: ReactNode } & (
  | { dismissible: true; onDismiss: () => void }
  | { dismissible?: false; onDismiss?: never }
);

export default function Notice({ children, dismissible, onDismiss }: NoticeProps) {
  return (
    <div className="notice">
      {children}
      {dismissible && <button type="button" onClick={onDismiss}>Dismiss</button>}
    </div>
  );
}
