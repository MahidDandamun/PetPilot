import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import Avatar from '@/components/ui/Avatar';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export interface Pet {
  id: string;
  name: string;
  photo: import('react-native').ImageSourcePropType;
  colors: readonly [string, string, ...string[]];
}

interface PetStoryBarProps {
  pets: Pet[];
  selectedPetId: string;
  onSelectPet: (id: string) => void;
}

export function PetStoryBar({ pets, selectedPetId, onSelectPet }: PetStoryBarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {pets.map((pet) => {
          const isActive = pet.id === selectedPetId;
          return (
            <Pressable
              key={pet.id}
              onPress={() => onSelectPet(pet.id)}
              style={({ pressed }) => [
                styles.itemContainer,
                pressed && { transform: [{ scale: 0.95 }] },
              ]}
            >
              <Avatar
                source={pet.photo}
                size="lg"
                colors={pet.colors}
                active={isActive}
              />
              <Text
                style={[
                  styles.name,
                  {
                    color: isActive ? theme.foreground : theme.mutedForeground,
                    fontWeight: isActive ? '600' : '400',
                  },
                ]}
              >
                {pet.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.s4,
  },
  scrollContent: {
    paddingHorizontal: spacing.s6,
    gap: spacing.s4,
  },
  itemContainer: {
    alignItems: 'center',
    gap: spacing.s2,
  },
  name: {
    ...Typography.bodyTiny,
  },
});
