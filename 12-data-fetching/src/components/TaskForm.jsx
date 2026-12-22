import { useRef, useState } from 'react';
import { useAddTask } from '../queries/tasks.js';

const MAX_LENGTH = 80;

export default function TaskForm() {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const addTask = useAddTask();

  function handleChange(event) {
    setText(event.target.value);
    if (error !== '') setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = text.trim();
    if (trimmed === '') {
      setError('Enter a task before adding it.');
      inputRef.current.focus();
      return;
    }

    // Clear the box only once the server has accepted the task.
    addTask.mutate(trimmed, {
      onSuccess: () => {
        setText('');
        inputRef.current?.focus();
      },
    });
  }

  const message = error || (addTask.isError ? addTask.error.message : '');

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-task" className="visually-hidden">New task</label>
      <div className="row">
        <input
          id="new-task"
          ref={inputRef}
          value={text}
          onChange={handleChange}
          maxLength={MAX_LENGTH}
          placeholder="What needs doing?"
          aria-invalid={message !== ''}
          aria-describedby={message !== '' ? 'new-task-error' : undefined}
        />
        <button type="submit" disabled={addTask.isPending}>
          {addTask.isPending ? 'Adding…' : 'Add'}
        </button>
      </div>
      {message !== '' && (
        <p id="new-task-error" className="error" role="alert">{message}</p>
      )}
    </form>
  );
}
