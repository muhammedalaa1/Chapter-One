import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { TaskFilter as Filter } from '../task';

const OPTIONS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

type Props = {
  value: Filter;
  counts: Record<Filter, number>;
  onChange: (filter: Filter) => void;
};

export function TaskFilter({ value, counts, onChange }: Props) {
  const theme = useTheme();
  const [tabWidth, setTabWidth] = useState(0);
  const selectedIndex = OPTIONS.findIndex((option) => option.value === value);

  return (
    <View
      accessibilityRole="tablist"
      onLayout={(e) => setTabWidth((e.nativeEvent.layout.width - Spacing.one * 2) / OPTIONS.length)}
      style={[styles.container, { backgroundColor: theme.backgroundElement }]}>
      {/* Reanimated CSS transition: changing translateX slides the pill to the selected tab. */}
      <Animated.View
        style={[
          styles.indicator,
          {
            width: tabWidth,
            backgroundColor: theme.background,
            transform: [{ translateX: selectedIndex * tabWidth }],
            transitionProperty: 'transform',
            transitionDuration: 250,
            transitionTimingFunction: 'ease-out',
          },
        ]}
      />
      {OPTIONS.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={({ pressed }) => [
              styles.option,
              { opacity: pressed ? 0.6 : 1 },
            ]}>
            <ThemedText type={selected ? 'smallBold' : 'small'} themeColor={selected ? 'text' : 'textSecondary'}>
              {option.label} ({counts[option.value]})
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: Spacing.one,
    borderRadius: Spacing.three,
  },
  indicator: {
    position: 'absolute',
    top: Spacing.one,
    bottom: Spacing.one,
    left: Spacing.one,
    borderRadius: Spacing.three - Spacing.one,
  },
  option: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three - Spacing.one,
  },
});
