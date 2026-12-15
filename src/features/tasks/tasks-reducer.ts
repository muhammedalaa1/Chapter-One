import type { Task, TaskFilter } from './task';

export type TasksAction =
  | { type: 'add'; id: string; title: string; createdAt: number }
  | { type: 'edit'; id: string; title: string }
  | { type: 'toggle'; id: string }
  | { type: 'delete'; id: string };

export function filterTasks(tasks: Task[], filter: TaskFilter): Task[] {
  if (filter === 'all') return tasks;
  return tasks.filter((t) => t.completed === (filter === 'completed'));
}

// Pure: no React Native imports, so it runs under `node --test`.
export function tasksReducer(tasks: Task[], action: TasksAction): Task[] {
  switch (action.type) {
    case 'add': {
      const title = action.title.trim();
      if (!title) return tasks;
      return [{ id: action.id, title, completed: false, createdAt: action.createdAt }, ...tasks];
    }
    case 'edit': {
      const title = action.title.trim();
      if (!title) return tasks;
      return tasks.map((t) => (t.id === action.id ? { ...t, title } : t));
    }
    case 'toggle':
      return tasks.map((t) => (t.id === action.id ? { ...t, completed: !t.completed } : t));
    case 'delete':
      return tasks.filter((t) => t.id !== action.id);
  }
}
