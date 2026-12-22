import { useActionState, useOptimistic } from 'react';
import { useFormStatus } from 'react-dom';
import { sendComment } from '../api.js';

function SubmitButton() {
  const { pending } = useFormStatus(); // reads the form around it
  return <button type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send'}</button>;
}

export default function Comments() {
  const [state, submitAction] = useActionState(
    async (previous, formData) => {
      const text = formData.get('text').trim();
      if (text === '') return { ...previous, error: 'Write something first.' };

      addOptimistic(text);
      try {
        return { comments: await sendComment(text), error: null };
      } catch (error) {
        return { ...previous, error: error.message };
      }
    },
    { comments: [{ id: 1, text: 'Great post!' }], error: null },
  );

  const [optimistic, addOptimistic] = useOptimistic(state.comments, (current, text) => [
    ...current,
    { id: 'pending', text, isPending: true },
  ]);

  return (
    <section>
      <h2>4. Actions and useOptimistic</h2>
      <ul>
        {optimistic.map((comment) => (
          <li key={comment.id} style={{ opacity: comment.isPending ? 0.5 : 1 }}>
            {comment.text}
          </li>
        ))}
      </ul>
      <form action={submitAction}>
        <label>
          Comment <input name="text" />
        </label>
        <SubmitButton />
      </form>
      {state.error && <p role="alert">{state.error}</p>}
    </section>
  );
}
