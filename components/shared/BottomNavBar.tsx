import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Home, Activity, Calendar, Settings, Plus } from 'lucide-react-native';
import { radius, shadows, spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export function BottomNavBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const getIcon = (routeName: string, isFocused: boolean, color: string) => {
    const size = 20;
    switch (routeName) {
      case 'index':
        return <Home size={size} color={color} />;
      case 'activity':
        return <Activity size={size} color={color} />;
      case 'schedule':
        return <Calendar size={size} color={color} />;
      case 'settings':
        return <Settings size={size} color={color} />;
      default:
        return <Home size={size} color={color} />;
    }
  };

  const getLabel = (routeName: string) => {
    switch (routeName) {
      case 'index': return 'Home';
      case 'activity': return 'History';
      case 'schedule': return 'Schedule';
      case 'settings': return 'Settings';
      default: return routeName;
    }
  };

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.container, { backgroundColor: theme.card }, shadows.lg]}>
        {state.routes.map((route, index) => {
          if (route.name === '+not-found') return null;
          
          const isFocused = state.index === index;
          const color = isFocused ? theme.primary : theme.mutedForeground;

          // Insert the FAB in the middle (index 2)
          if (index === 2) {
            return (
              <React.Fragment key="fab-fragment">
                <View key="fab" style={styles.fabContainer}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.fab,
                      shadows.xl,
                      { borderColor: theme.background },
                      pressed && { transform: [{ scale: 0.95 }, { translateY: -8 }] },
                    ]}
                    onPress={() => {
                      // Handle FAB logic here, e.g. open "Feed Now" modal
                    }}
                  >
                    <LinearGradient
                      colors={[theme.primary, '#9333EA']}
                      style={styles.fabGradient}
                    >
                      <Plus size={28} color="#FFF" />
                    </LinearGradient>
                  </Pressable>
                </View>

                {/* Render the actual 3rd tab after the FAB */}
                <Pressable
                  key={route.key}
                  onPress={() => navigation.navigate(route.name)}
                  style={[styles.tabButton, isFocused && { backgroundColor: theme.muted }]}
                >
                  {getIcon(route.name, isFocused, color)}
                  <Text style={[styles.label, { color }]}>{getLabel(route.name)}</Text>
                </Pressable>
              </React.Fragment>
            );
          }

          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={[styles.tabButton, isFocused && { backgroundColor: theme.muted }]}
            >
              {getIcon(route.name, isFocused, color)}
              <Text style={[styles.label, { color }]}>{getLabel(route.name)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 32 : 16,
    left: 24,
    right: 24,
    alignItems: 'center',
    zIndex: 50,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 32,
    width: '100%',
    maxWidth: 382,
    gap: 8,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    flex: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
  },
  fabContainer: {
    position: 'relative',
    width: 64,
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: -10, // Moves it up from the normal flow (-8 based on design)
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    transform: [{ translateY: -8 }],
  },
  fabGradient: {
    flex: 1,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
