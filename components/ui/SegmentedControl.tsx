import React from 'react';
import { View, Text, Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { radius, shadows } from '@/constants/Layout';
import { Typography } from '@/constants/Typography';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface SegmentedControlProps {
  options: string[];
  selectedOption: string;
  onSelect: (option: string) => void;
  style?: StyleProp<ViewStyle>;
}

export function SegmentedControl({
  options,
  selectedOption,
  onSelect,
  style,
}: SegmentedControlProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.muted },
        shadows.inner,
        style,
      ]}
    >
      {options.map((option) => {
        const isActive = option === selectedOption;
        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={({ pressed }) => [
              styles.segment,
              isActive && { backgroundColor: theme.background },
              isActive && shadows.sm,
              pressed && !isActive && { opacity: 0.7 },
            ]}
          >
            <Text
              style={[
                styles.text,
                {
                  color: isActive ? theme.foreground : theme.mutedForeground,
                  fontWeight: isActive ? '600' : '400',
                },
              ]}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 6,
    borderRadius: radius.pill,
    alignSelf: 'center',
    gap: 4,
  },
  segment: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: radius.pill,
  },
  text: {
    ...Typography.body,
    textAlign: 'center',
  },
});
