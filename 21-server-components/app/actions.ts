'use server';

import { updateTag } from 'next/cache';
import { insertNote } from '@/lib/notes';

export type AddNoteState = { error: string | null; savedCount: number };

// This is a public endpoint. Check who is calling and what they sent, every time.
export async function addNote(previous: AddNoteState, formData: FormData): Promise<AddNoteState> {
  const title = String(formData.get('title') ?? '').trim();
  const body = String(formData.get('body') ?? '').trim();
  if (title === '' || title.length > 80) {
    return { ...previous, error: 'Enter a title of up to 80 characters.' };
  }

  await insertNote(title, body);
  updateTag('notes'); // the next read of getNotes() is fresh
  return { error: null, savedCount: previous.savedCount + 1 };
}
