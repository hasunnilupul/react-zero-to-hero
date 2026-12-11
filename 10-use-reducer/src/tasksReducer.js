// All the rules for changing the task list live here, in one plain function.
// No React, no localStorage, no randomness: given the same state and action it
// always returns the same result, which is also what makes it easy to test.

export const initialState = { tasks: [], lastDeleted: null };

// Ids come from here, NOT from inside the reducer. React may call a reducer
// twice in development to catch impure ones, so it must not generate ids.
export function createTask(text) {
  return { id: crypto.randomUUID(), text, completed: false };
}

// Action names say what happened, not what to do: 'toggled', not 'toggleTask'.
export function tasksReducer(state, action) {
  switch (action.type) {
    case 'added':
      return { ...state, tasks: [...state.tasks, action.task] };

    case 'addedMany':
      return { ...state, tasks: [...state.tasks, ...action.tasks] };

    case 'toggled':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id ? { ...task, completed: !task.completed } : task,
        ),
      };

    case 'edited':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.id ? { ...task, text: action.text } : task,
        ),
      };

    case 'deleted': {
      const index = state.tasks.findIndex((task) => task.id === action.id);
      if (index === -1) return state; // same object back: React skips the re-render
      return {
        tasks: state.tasks.filter((_, i) => i !== index),
        lastDeleted: { task: state.tasks[index], index },
      };
    }

    case 'deletionUndone': {
      if (state.lastDeleted === null) return state;
      const { task, index } = state.lastDeleted;
      const tasks = [...state.tasks];
      tasks.splice(Math.min(index, tasks.length), 0, task);
      return { tasks, lastDeleted: null };
    }

    case 'completedCleared':
      return { ...state, tasks: state.tasks.filter((task) => !task.completed) };

    default:
      // A typo in an action name should fail loudly, not be ignored.
      throw new Error(`Unknown action type: ${action.type}`);
  }
}
