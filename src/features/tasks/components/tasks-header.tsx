import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

type Props = {
  total: number;
  completed: number;
};

export function TasksHeader({ total, completed }: Props) {
  return (
    <View style={styles.container}>
      <ThemedText type="subtitle">My Tasks</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {total === 0 ? 'Nothing to do yet' : `${completed} of ${total} done`}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.one,
  },
});
