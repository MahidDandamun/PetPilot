export interface FeedNotificationPayload {
  scheduleId?: string;
  type: 'upcoming_feed' | 'feed_success' | 'feed_error';
  amount?: number;
}
