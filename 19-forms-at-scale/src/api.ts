import type { Application } from './schema.ts';

export type FieldErrors = Partial<Record<'email', string>>;

// A fake server. It knows things the browser cannot, such as which emails are taken.
export async function submitApplication(
  application: Application,
): Promise<{ ok: true } | { ok: false; errors: FieldErrors }> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (application.email === 'taken@example.com') {
    return { ok: false, errors: { email: 'This email has already applied.' } };
  }
  return { ok: true };
}
