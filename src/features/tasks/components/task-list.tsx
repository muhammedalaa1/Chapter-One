import { StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutLeft, LinearTransition } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

import type { Task } from '../task';
import { TaskItem } from './task-item';

type Props = {
  tasks: Task[];
  emptyMessage: string;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => boolean;
  onDelete: (id: string) => void;
};

export function TaskList({ tasks, emptyMessage, onToggle, onEdit, onDelete }: Props) {
  return (
    <Animated.FlatList
      data={tasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item }) => (
        <Animated.View entering={FadeInDown} exiting={FadeOutLeft}>
          <TaskItem task={item} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        </Animated.View>
      )}
      itemLayoutAnimation={LinearTransition}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, tasks.length === 0 && styles.emptyContent]}
      ListEmptyComponent={
        <ThemedText themeColor="textSecondary" style={styles.empty}>
          {emptyMessage}
        </ThemedText>
      }
    />
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.two,
    paddingBottom: Spacing.four,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  empty: {
    textAlign: 'center',
  },
});
