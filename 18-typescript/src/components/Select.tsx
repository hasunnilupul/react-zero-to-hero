import { useId } from 'react';

type SelectProps<T> = {
  label: string;
  options: readonly T[];
  value: T;
  getKey: (option: T) => string;
  getLabel: (option: T) => string;
  onChange: (option: T) => void;
};

// Generic: T is worked out from `options`, so onChange receives the right type.
export default function Select<T>({
  label, options, value, getKey, getLabel, onChange,
}: SelectProps<T>) {
  const id = useId();
  return (
    <p>
      <label htmlFor={id}>{label}</label>{' '}
      <select
        id={id}
        value={getKey(value)}
        onChange={(event) => {
          const next = options.find((option) => getKey(option) === event.target.value);
          if (next !== undefined) onChange(next);
        }}
      >
        {options.map((option) => (
          <option key={getKey(option)} value={getKey(option)}>{getLabel(option)}</option>
        ))}
      </select>
    </p>
  );
}
