// The "database" behind our fake API: plain functions over an array.
// No HTTP in here, so it is easy to test.

const SEED = [
  { text: 'Read the TanStack Query docs', completed: true },
  { text: 'Replace my useEffect fetching', completed: false },
  { text: 'Fail to save me (toggle this one)', completed: false },
];

export function createStore() {
  let tasks = SEED.map((task) => ({ id: crypto.randomUUID(), ...task }));

  return {
    list: () => tasks,

    get: (id) => tasks.find((task) => task.id === id) ?? null,

    add(text) {
      const task = { id: crypto.randomUUID(), text, completed: false };
      tasks = [...tasks, task];
      return task;
    },

    // `patch` may hold `text` and/or `completed`. Anything else is ignored.
    update(id, patch) {
      const current = tasks.find((task) => task.id === id);
      if (current === undefined) return null;

      const next = { ...current };
      if (typeof patch.text === 'string') next.text = patch.text;
      if (typeof patch.completed === 'boolean') next.completed = patch.completed;

      tasks = tasks.map((task) => (task.id === id ? next : task));
      return next;
    },

    remove(id) {
      const exists = tasks.some((task) => task.id === id);
      tasks = tasks.filter((task) => task.id !== id);
      return exists;
    },
  };
}
