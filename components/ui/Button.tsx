import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { radius, shadows } from '@/constants/Layout';
import { useColorScheme } from '@/components/useColorScheme';

type ButtonVariant = 'primary' | 'secondary' | 'connect' | 'outline';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: React.ReactNode;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
  textStyle,
  icon,
}: ButtonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const getBackgroundColor = (pressed: boolean) => {
    if (disabled || loading) return theme.muted;
    switch (variant) {
      case 'primary':
        return theme.primary;
      case 'secondary':
        return theme.secondary;
      case 'connect':
        return theme.accentGreen;
      case 'outline':
        return 'transparent';
    }
  };

  const getTextColor = () => {
    if (disabled || loading) return theme.mutedForeground;
    switch (variant) {
      case 'primary':
        return theme.primaryForeground;
      case 'secondary':
        return theme.secondaryForeground;
      case 'connect':
        return theme.successText;
      case 'outline':
        return theme.primary;
    }
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: getBackgroundColor(pressed),
          opacity: pressed && !disabled && !loading ? 0.9 : 1,
          transform: [{ scale: pressed && !disabled && !loading ? 0.98 : 1 }],
          borderColor: variant === 'outline' ? theme.primary : 'transparent',
          borderWidth: variant === 'outline' ? 2 : 0,
        },
        variant !== 'outline' && shadows.md,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <>
          {icon}
          {title.length > 0 && (
            <Text
              style={[
                Typography.button,
                { color: getTextColor(), marginLeft: icon ? 8 : 0 },
                textStyle,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}
            >
              {title}
            </Text>
          )}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    paddingHorizontal: 32,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
