import { QueryClient } from '@tanstack/react-query';

import { API_URLS } from '@/shared/api/main';

/**
 * Утилита для инвалидации запросов кастингов
 * @param queryClient - экземпляр QueryClient
 * @param castingId - ID кастинга (опционально)
 */
export const invalidateCastingQueries = (
  queryClient: QueryClient,
  castingId?: number
): void => {
  // Инвалидируем конкретный кастинг, если передан ID
  if (castingId) {
    queryClient.invalidateQueries({
      queryKey: [API_URLS.castings.show(castingId)]
    });
  }

  const queryKeys: Array<readonly unknown[]> = [
    [API_URLS.castings.search],
    [API_URLS.castings.list.new],
    [API_URLS.castings.list.all],
    ['findCastings']
  ];

  queryKeys.forEach(queryKey => {
    queryClient.invalidateQueries({ queryKey });
  });
};
