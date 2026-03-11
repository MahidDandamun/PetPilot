import React from 'react';
import { View, StyleSheet, ViewProps, StyleProp, ViewStyle } from 'react-native';
import { radius, shadows } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface CardProps extends ViewProps {
  size?: 'md' | 'lg' | 'xl';
  style?: StyleProp<ViewStyle>;
}

export function Card({ size = 'lg', style, children, ...props }: CardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const getRadius = () => {
    switch (size) {
      case 'md':
        return radius.md; // 20
      case 'lg':
        return radius.lg; // 24
      case 'xl':
        return radius.xxxl; // 48
      default:
        return radius.lg;
    }
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderRadius: getRadius(),
        },
        shadows.md,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24,
    width: '100%',
  },
});
