// This file is never imported. Each line below is a mistake that the compiler catches.
// Delete a `@ts-expect-error` comment and run `pnpm typecheck` to read the message.
import Button from './components/Button.tsx';
import Notice from './components/Notice.tsx';
import type { RequestState } from './types.ts';

// @ts-expect-error "warning" is not one of the variants
export const wrongVariant = <Button variant="warning">Save</Button>;

// @ts-expect-error a dismissible notice needs onDismiss
export const missingHandler = <Notice dismissible>Hello</Notice>;

export function readTooEarly(state: RequestState<string[]>) {
  // @ts-expect-error data only exists when status is "success"
  return state.data.length;
}

export function firstTitle(titles: string[]) {
  // @ts-expect-error the array may be empty (noUncheckedIndexedAccess)
  return titles[0].toUpperCase();
}
