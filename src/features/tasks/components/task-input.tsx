import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  /** Returns true when the task was added, so the input can clear. */
  onAdd: (title: string) => boolean;
};

export function TaskInput({ onAdd }: Props) {
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const canAdd = title.trim().length > 0;

  const submit = () => {
    if (onAdd(title)) setTitle('');
  };

  return (
    <View style={styles.row}>
      <TextInput
        value={title}
        onChangeText={setTitle}
        onSubmitEditing={submit}
        submitBehavior="submit"
        placeholder="Add a task…"
        placeholderTextColor={theme.textSecondary}
        returnKeyType="done"
        maxLength={200}
        accessibilityLabel="New task description"
        style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
      />
      <Pressable
        onPress={submit}
        disabled={!canAdd}
        accessibilityRole="button"
        accessibilityLabel="Add task"
        accessibilityState={{ disabled: !canAdd }}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.accent, opacity: !canAdd ? 0.4 : pressed ? 0.7 : 1 },
        ]}>
        <ThemedText style={styles.buttonText}>Add</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three - Spacing.one,
    borderRadius: Spacing.three,
  },
  button: {
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.three,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 700,
  },
});
