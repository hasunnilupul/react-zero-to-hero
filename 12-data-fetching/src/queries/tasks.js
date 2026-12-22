import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as api from '../api.js';

// Query keys in one place. Invalidating ['tasks'] matches every key below it.
export const taskKeys = {
  all: ['tasks'],
  list: () => ['tasks', 'list'],
  detail: (id) => ['tasks', 'detail', id],
};

export const tasksQuery = () =>
  queryOptions({
    queryKey: taskKeys.list(),
    queryFn: ({ signal }) => api.fetchTasks(signal),
  });

export const taskQuery = (id) =>
  queryOptions({
    queryKey: taskKeys.detail(id),
    queryFn: ({ signal }) => api.fetchTask(id, signal),
  });

export const useTasks = () => useQuery(tasksQuery());
export const useTask = (id) => useQuery(taskQuery(id));

export function useAddTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createTask,
    // After the server accepts it, mark every task query stale and refetch.
    onSettled: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
  });
}

export function useEditTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, text }) => api.updateTask(id, { text }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.deleteTask,
    onSettled: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
  });
}

// Optimistic: the checkbox flips at once, and flips back if the server says no.
export function useToggleTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, completed }) => api.updateTask(id, { completed }),

    async onMutate({ id, completed }) {
      // 1. Stop in-flight refetches from overwriting our guess.
      await queryClient.cancelQueries({ queryKey: taskKeys.all });

      // 2. Remember what the cache held, so we can undo.
      const previousList = queryClient.getQueryData(taskKeys.list());
      const previousDetail = queryClient.getQueryData(taskKeys.detail(id));

      // 3. Write the guess into the cache.
      queryClient.setQueryData(taskKeys.list(), (tasks) =>
        tasks?.map((task) => (task.id === id ? { ...task, completed } : task)),
      );
      queryClient.setQueryData(taskKeys.detail(id), (task) =>
        task ? { ...task, completed } : task,
      );

      return { previousList, previousDetail };
    },

    onError(_error, { id }, context) {
      queryClient.setQueryData(taskKeys.list(), context.previousList);
      queryClient.setQueryData(taskKeys.detail(id), context.previousDetail);
    },

    // Success or failure, finish by asking the server what is really true.
    onSettled: () => queryClient.invalidateQueries({ queryKey: taskKeys.all }),
  });
}
