import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { getNote } from '@/lib/notes';

async function NoteBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await getNote(id);
  if (note === undefined) notFound();

  return (
    <article>
      <h1>{note.title}</h1>
      <p>{note.body}</p>
    </article>
  );
}

export default function NotePage({ params }: PageProps<'/notes/[id]'>) {
  return (
    <Suspense fallback={<p>Loading note…</p>}>
      <NoteBody params={params} />
    </Suspense>
  );
}
