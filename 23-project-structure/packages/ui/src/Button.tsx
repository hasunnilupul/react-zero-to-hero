import type { ComponentProps } from 'react';

type ButtonProps = ComponentProps<'button'> & { variant?: 'primary' | 'plain' };

export function Button({ variant = 'plain', type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={`ui-button ui-button-${variant}`} {...rest} />;
}
