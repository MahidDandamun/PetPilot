import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';
import Animated, { 
  useAnimatedStyle, 
  withTiming, 
  interpolateColor,
  useDerivedValue
} from 'react-native-reanimated';
import Colors from '@/constants/Colors';
import * as Haptics from 'expo-haptics';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}

const SWITCH_WIDTH = 50;
const SWITCH_HEIGHT = 28;
const KNOB_SIZE = 24;
const PADDING = 2;

export const Switch: React.FC<SwitchProps> = ({ value, onValueChange, disabled = false }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  // Derive progress for animations (0 = off, 1 = on)
  const progress = useDerivedValue(() => {
    return withTiming(value ? 1 : 0, { duration: 250 });
  }, [value]);

  const animatedTrackStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      [theme.textMuted + '80', theme.primary] // Grey to Primary
    );
    return { backgroundColor };
  });

  const animatedKnobStyle = useAnimatedStyle(() => {
    const leftMargin = (SWITCH_WIDTH - KNOB_SIZE - PADDING * 2) * progress.value;
    return {
      transform: [{ translateX: leftMargin }],
    };
  });

  const handlePress = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onValueChange(!value);
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={[{ opacity: disabled ? 0.5 : 1 }]}
    >
      <Animated.View style={[styles.track, animatedTrackStyle]}>
        <Animated.View style={[styles.knob, { backgroundColor: '#fff' }, animatedKnobStyle]} />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  track: {
    width: SWITCH_WIDTH,
    height: SWITCH_HEIGHT,
    borderRadius: SWITCH_HEIGHT / 2,
    padding: PADDING,
  },
  knob: {
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: KNOB_SIZE / 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
});
