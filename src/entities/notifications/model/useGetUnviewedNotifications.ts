import { useQuery } from '@tanstack/react-query';

import { useErrorEffect } from '@/shared/lib/errors';

import { API_URLS } from '@/shared/api/main';

import { getUnviewedNotifications } from '@/entities/notifications/api/getUnviewedNotifications';

/**
 * Хук для количества непрочитанных уведомлений
 */
export const useGetUnviewedNotifications = () => {
  const {
    data: unviewedNotifications,
    error,
    isLoading
  } = useQuery({
    queryKey: [API_URLS.notifications.unviewedCount],
    queryFn: getUnviewedNotifications
  });

  useErrorEffect(error);

  const unviewedNotificationsCount = unviewedNotifications?.unviewed_count || 0;

  return { unviewedNotificationsCount, isLoading };
};
