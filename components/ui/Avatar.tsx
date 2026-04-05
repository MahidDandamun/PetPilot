import React from 'react';
import { View, Image, StyleSheet, StyleProp, ViewStyle, ImageSourcePropType } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { shadows } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export type AvatarSize = 'md' | 'lg';

interface AvatarProps {
  source: ImageSourcePropType; // Image source
  size?: AvatarSize;
  colors?: readonly [string, string, ...string[]];
  style?: StyleProp<ViewStyle>;
  active?: boolean; // Shows the active gradient ring
}

export default function Avatar({
  source,
  size = 'lg',
  colors = ['#A78BFA', '#D8B4FE'], // Default primary to purple-300
  style,
  active = false,
}: AvatarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  
  const dim = size === 'lg' ? 80 : 56;
  const padding = size === 'lg' ? 4 : 3;

  return (
    <View style={style}>
      <LinearGradient
        colors={colors}
        style={[
          {
            width: dim,
            height: dim,
            borderRadius: dim / 2,
            padding: padding,
            alignItems: 'center',
            justifyContent: 'center',
          },
          shadows.sm,
          active && {
            borderWidth: 4,
            borderColor: 'rgba(167, 139, 250, 0.3)', // Active ring
          },
        ]}
      >
        <Image
          source={source}
          style={[
            styles.image,
            {
              borderRadius: dim / 2,
              backgroundColor: theme.background,
            }
          ]}
          resizeMode="cover"
        />
      </LinearGradient>
      {active && size === 'lg' && (
        <View
          style={[
            styles.activeIndicator,
            { backgroundColor: theme.primary, borderColor: theme.background },
            shadows.sm,
          ]}
        >
          <View style={[styles.innerDot, { backgroundColor: theme.primaryForeground }]} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  activeIndicator: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
