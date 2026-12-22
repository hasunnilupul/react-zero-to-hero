import { z } from 'zod';

const MAX_FILE_BYTES = 1_000_000;

export const applicationSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.'),
  email: z.email('Enter a valid email address.'),
  // Inputs give strings. `coerce` turns "4" into 4 before the checks run.
  yearsExperience: z.coerce.number<string>().int().min(0, 'Cannot be negative.').max(60, 'That seems like a lot.'),
  projects: z
    .array(
      z.object({
        title: z.string().trim().min(1, 'Give the project a title.'),
        url: z.url({ protocol: /^https?$/, error: 'Enter a full link, starting with https://' }),
      }),
    )
    .min(1, 'Add at least one project.'),
  resume: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, 'Choose a file.')
    .refine((files) => files?.[0]?.type === 'application/pdf', 'The file must be a PDF.')
    .refine((files) => (files?.[0]?.size ?? 0) <= MAX_FILE_BYTES, 'The file must be under 1 MB.'),
});

// What the inputs hold (yearsExperience is a string)...
export type ApplicationInput = z.input<typeof applicationSchema>;
// ...and what you get after validation (yearsExperience is a number).
export type Application = z.output<typeof applicationSchema>;
