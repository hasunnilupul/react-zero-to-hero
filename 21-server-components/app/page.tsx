import Link from 'next/link';
import { connection } from 'next/server';
import { Suspense } from 'react';
import AddNoteForm from '@/components/AddNoteForm';
import Collapsible from '@/components/Collapsible';
import { getNotes, getVisitorsNow } from '@/lib/notes';

// Server Components: async, with direct access to the data.
async function NoteList() {
  const notes = await getNotes();
  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>
          <Link href={`/notes/${note.id}`}>{note.title}</Link>
        </li>
      ))}
    </ul>
  );
}

async function Visitors() {
  await connection(); // wait for a real request
  return <p>{await getVisitorsNow()} people are reading now.</p>;
}

export default function HomePage() {
  return (
    <>
      <h1>Notes</h1>
      <Suspense fallback={<p>Counting readers…</p>}>
        <Visitors />
      </Suspense>
      <Collapsible title="all notes">
        <NoteList />
      </Collapsible>
      <AddNoteForm />
    </>
  );
}
