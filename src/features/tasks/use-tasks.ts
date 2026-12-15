import * as Haptics from 'expo-haptics';
import { useReducer, useState } from 'react';

import type { TaskFilter } from './task';
import { filterTasks, tasksReducer } from './tasks-reducer';

// Local, in-memory ids are enough: tasks are not persisted or synced.
const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function useTasks() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  const [filter, setFilter] = useState<TaskFilter>('all');
  const completedCount = tasks.filter((t) => t.completed).length;

  return {
    visibleTasks: filterTasks(tasks, filter),
    filter,
    setFilter,
    counts: { all: tasks.length, active: tasks.length - completedCount, completed: completedCount },
    addTask(title: string) {
      if (!title.trim()) return false;
      dispatch({ type: 'add', id: newId(), title, createdAt: Date.now() });
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return true;
    },
    editTask(id: string, title: string) {
      if (!title.trim()) return false;
      dispatch({ type: 'edit', id, title });
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return true;
    },
    toggleTask(id: string) {
      dispatch({ type: 'toggle', id });
      void Haptics.selectionAsync();
    },
    deleteTask(id: string) {
      dispatch({ type: 'delete', id });
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    },
  };
}
