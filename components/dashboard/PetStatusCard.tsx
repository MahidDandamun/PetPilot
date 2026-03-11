import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Clock } from 'lucide-react-native';
import { Typography } from '@/constants/Typography';
import { spacing } from '@/constants/Layout';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import type { Pet } from './PetStoryBar';

interface PetStatusCardProps {
  pet: Pet;
  statusText: string;
  onFeedNow: () => void;
  loading?: boolean;
}

export function PetStatusCard({ pet, statusText, onFeedNow, loading }: PetStatusCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <Card size="xl" style={styles.card}>
      <View style={styles.topSection}>
        <Avatar
          source={pet.photo}
          size="lg"
          colors={pet.colors}
          style={styles.avatar}
        />
        <View style={styles.infoContainer}>
          <Text style={[styles.name, { color: theme.foreground }]}>
            {pet.name}
          </Text>
          <View style={styles.statusRow}>
            <Clock size={16} color={theme.mutedForeground} />
            <Text style={[styles.statusText, { color: theme.mutedForeground }]}>
              {statusText}
            </Text>
          </View>
        </View>
      </View>
      
      <Button
        title="Feed Now"
        variant="primary"
        onPress={onFeedNow}
        loading={loading}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.s6,
    paddingHorizontal: spacing.s6,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.s4,
  },
  avatar: {
    flexShrink: 0,
  },
  infoContainer: {
    flex: 1,
    paddingTop: spacing.s1,
    gap: spacing.s1,
  },
  name: {
    ...Typography.heading2,
    marginBottom: spacing.s1,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s2,
  },
  statusText: {
    ...Typography.bodySmall,
  },
});
