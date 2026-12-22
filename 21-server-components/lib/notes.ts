import 'server-only'; // importing this file from a Client Component is a build error
import { cacheLife, cacheTag } from 'next/cache';

export type Note = { id: string; title: string; body: string };

// Stands in for a database. It lives in memory, so a restart resets it.
const store = globalThis as unknown as { notes?: Note[] };
store.notes ??= [
  { id: '1', title: 'Server Components', body: 'They run on the server and send no JavaScript.' },
  { id: '2', title: 'Client Components', body: 'They hydrate in the browser and can be interactive.' },
];

const slowly = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Shared by everyone and rarely changed, so it is cached until a note changes.
export async function getNotes(): Promise<Note[]> {
  'use cache';
  cacheLife('hours');
  cacheTag('notes');

  await slowly(800);
  return store.notes ?? [];
}

export async function getNote(id: string): Promise<Note | undefined> {
  await slowly(300);
  return store.notes?.find((note) => note.id === id);
}

// Fresh on every request: not cached, so it needs a <Suspense> above it.
export async function getVisitorsNow(): Promise<number> {
  await slowly(1200);
  return 1 + Math.floor(Math.random() * 50);
}

export async function insertNote(title: string, body: string): Promise<Note> {
  const note = { id: crypto.randomUUID(), title, body };
  store.notes = [...(store.notes ?? []), note];
  return note;
}
