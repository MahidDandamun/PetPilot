import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { radius } from '@/constants/Layout';
import { Typography } from '@/constants/Typography';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export type BadgeVariant = 'success' | 'error' | 'warning' | 'info';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: StyleProp<ViewStyle>;
}

export default function Badge({ label, variant = 'info', style }: BadgeProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const getStyles = () => {
    switch (variant) {
      case 'success':
        return { bg: theme.accentGreen, text: theme.successText };
      case 'error':
        return { bg: theme.accentRed, text: theme.errorText };
      case 'warning':
        return { bg: theme.warningBadge, text: theme.warningText };
      case 'info':
        return { bg: theme.accentBlue, text: theme.infoText };
    }
  };

  const colors = getStyles();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.bg },
        style,
      ]}
    >
      <Text style={[styles.text, { color: colors.text }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  text: {
    ...Typography.bodyTiny,
    fontWeight: '500',
  },
});
