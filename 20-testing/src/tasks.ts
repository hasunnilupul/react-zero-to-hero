export type Task = { id: string; title: string; completed: boolean };

export function summarize(tasks: Task[]): string {
  if (tasks.length === 0) return 'No tasks yet';
  const left = tasks.filter((task) => !task.completed).length;
  if (left === 0) return 'All done';
  return `${left} ${left === 1 ? 'task' : 'tasks'} left`;
}
