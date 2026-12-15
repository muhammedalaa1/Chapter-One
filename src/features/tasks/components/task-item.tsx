import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { Task } from '../task';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => boolean;
  onDelete: (id: string) => void;
};

export function TaskItem({ task, onToggle, onEdit, onDelete }: Props) {
  const theme = useTheme();
  const { completed } = task;
  const [draft, setDraft] = useState<string | null>(null);

  // Blank or unchanged drafts just close the editor and keep the old title.
  const finishEditing = () => {
    if (draft !== null && draft.trim() !== task.title) onEdit(task.id, draft);
    setDraft(null);
  };

  if (draft !== null) {
    return (
      <View style={[styles.row, { backgroundColor: theme.backgroundElement, borderColor: theme.accent }]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onBlur={finishEditing}
          submitBehavior="blurAndSubmit"
          autoFocus
          selectTextOnFocus
          returnKeyType="done"
          maxLength={200}
          accessibilityLabel="Edit task description"
          style={[styles.editInput, { color: theme.text }]}
        />
      </View>
    );
  }

  return (
    <View style={[styles.row, { backgroundColor: theme.backgroundElement }]}>
      <Pressable
        onPress={() => onToggle(task.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
        accessibilityLabel={task.title}
        style={({ pressed }) => [styles.toggle, { opacity: pressed ? 0.6 : 1 }]}>
        <View
          style={[
            styles.checkbox,
            { borderColor: completed ? theme.accent : theme.textSecondary },
            completed && { backgroundColor: theme.accent },
          ]}>
          {completed && <ThemedText style={styles.checkmark}>✓</ThemedText>}
        </View>
        <ThemedText
          themeColor={completed ? 'textSecondary' : 'text'}
          style={[styles.title, completed && styles.completedTitle]}>
          {task.title}
        </ThemedText>
      </Pressable>

      <Pressable
        onPress={() => setDraft(task.title)}
        hitSlop={Spacing.two}
        accessibilityRole="button"
        accessibilityLabel={`Edit ${task.title}`}
        style={({ pressed }) => [styles.iconButton, pressed && { backgroundColor: theme.backgroundSelected }]}>
        <ThemedText style={[styles.icon, { color: theme.accent }]}>✎</ThemedText>
      </Pressable>

      <Pressable
        onPress={() => onDelete(task.id)}
        hitSlop={Spacing.two}
        accessibilityRole="button"
        accessibilityLabel={`Delete ${task.title}`}
        style={({ pressed }) => [styles.iconButton, pressed && { backgroundColor: theme.backgroundSelected }]}>
        <ThemedText style={[styles.icon, { color: theme.danger }]}>✕</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
    paddingLeft: Spacing.three,
    paddingRight: Spacing.two,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  editInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.three,
  },
  toggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    lineHeight: 16,
    fontWeight: 700,
  },
  title: {
    flex: 1,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 18,
    fontWeight: 700,
  },
});
