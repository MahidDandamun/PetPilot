import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useColorScheme } from '@/components/useColorScheme';
import Animated, { FadeInUp, FadeOutRight } from 'react-native-reanimated';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { FeedRecord } from '@/services/database/feedQueries';

interface FeedTimelineProps {
  feedLogs: FeedRecord[];
}

export const FeedTimeline: React.FC<FeedTimelineProps> = ({ feedLogs }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[(colorScheme ?? 'light') as 'light' | 'dark'];
  const [showAll, setShowAll] = useState(false);

  const INITIAL_LIMIT = 5;
  const displayedLogs = showAll ? feedLogs : feedLogs.slice(0, INITIAL_LIMIT);

  const renderItem = ({ item, index }: { item: FeedRecord; index: number }) => {
    const isSuccess = item.status === 'success';
    const dateObj = new Date(item.timestamp);
    const dateStr = dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    const timeStr = dateObj.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

    return (
      <Animated.View 
        entering={FadeInUp.delay(Math.min(index * 50, 500))} 
        exiting={FadeOutRight}
        style={[styles.card, { backgroundColor: theme.cardBackground }]}
      >
        <View style={styles.cardHeader}>
          <Text style={[Typography.heading3, { color: theme.text }]}>{dateStr} at {timeStr}</Text>
          
          <View style={[
            styles.badge, 
            { backgroundColor: isSuccess ? theme.success + '33' : theme.error + '33' }
          ]}>
            <Text style={[
              Typography.bodySmall, 
              { color: isSuccess ? theme.success : theme.error, fontWeight: '600' }
            ]}>
              {isSuccess ? 'Success' : 'Missed'}
            </Text>
          </View>
        </View>
        
        <Text style={[Typography.body, { color: theme.textMuted, marginTop: 4 }]}>
          Portion: {item.portionSize}g
        </Text>
      </Animated.View>
    );
  };

  if (feedLogs.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[Typography.body, { color: theme.textMuted }]}>
          No feed history yet.
        </Text>
      </View>
    );
  }

  return (
    <>
      <FlatList
        data={displayedLogs}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        scrollEnabled={false} // Assume parent will provide scrolling if needed
      />
      {feedLogs.length > INITIAL_LIMIT && (
        <Pressable 
          onPress={() => setShowAll(!showAll)}
          style={[styles.toggleButton, { backgroundColor: theme.cardBackground }]}
        >
          <Text style={[Typography.button, { color: theme.primary }]}>
            {showAll ? 'Show Less' : `View All (${feedLogs.length} logs)`}
          </Text>
        </Pressable>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  emptyContainer: {
    padding: 64,
    alignItems: 'center',
  },
  card: {
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  separator: {
    height: 12,
  },
  toggleButton: {
    marginHorizontal: 24,
    marginBottom: 24,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  }
});
