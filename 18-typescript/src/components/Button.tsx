import type { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'danger';
};

// Accepts everything a real <button> does, `ref` included, plus `variant`.
export default function Button({ variant = 'secondary', type = 'button', ...rest }: ButtonProps) {
  return <button type={type} data-variant={variant} {...rest} />;
}
