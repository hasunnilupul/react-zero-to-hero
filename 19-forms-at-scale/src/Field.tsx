import { type ComponentProps, useId } from 'react';

type FieldProps = ComponentProps<'input'> & { label: string; error?: string };

// Label, input and error, wired together for screen readers. Used by every field.
export default function Field({ label, error, ...inputProps }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-invalid={error !== undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && <p id={errorId} className="error">{error}</p>}
    </div>
  );
}
