export type Task = {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
};

// Derived types: change Task and these follow.
export type NewTask = Omit<Task, 'id' | 'completed'>;
export type TaskPatch = Partial<Omit<Task, 'id'>>;

// Every state the request can be in, and only the data that state has.
export type RequestState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T };
