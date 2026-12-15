import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { TaskFilter } from '@/features/tasks/components/task-filter';
import { TaskInput } from '@/features/tasks/components/task-input';
import { TaskList } from '@/features/tasks/components/task-list';
import { TasksHeader } from '@/features/tasks/components/tasks-header';
import type { TaskFilter as Filter } from '@/features/tasks/task';
import { useTasks } from '@/features/tasks/use-tasks';

const EMPTY_MESSAGES: Record<Filter, string> = {
  all: 'No tasks yet.\nAdd one above to get started.',
  active: 'Nothing left to do. 🎉',
  completed: 'No completed tasks yet.',
};

export default function TasksScreen() {
  const { visibleTasks, filter, setFilter, counts, addTask, editTask, toggleTask, deleteTask } =
    useTasks();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <TasksHeader total={counts.all} completed={counts.completed} />
          <TaskInput onAdd={addTask} />
          <TaskFilter value={filter} counts={counts} onChange={setFilter} />
          <TaskList
            tasks={visibleTasks}
            emptyMessage={EMPTY_MESSAGES[filter]}
            onToggle={toggleTask}
            onEdit={editTask}
            onDelete={deleteTask}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  safeArea: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  content: {
    flex: 1,
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
});
