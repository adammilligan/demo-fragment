import { funnel } from 'remeda';

/**
 * Хук для создания дебаунсированной функции поиска
 * @param setSearchQuery - функция для установки значения поиска
 * @param minQuietPeriodMs - минимальный период тишины в миллисекундах
 * @returns дебаунсированная функция поиска
 */
export const useDebouncedSearch = (
  setSearchQuery: (query: string) => void,
  minQuietPeriodMs = 500
) => {
  return funnel(setSearchQuery, {
    minQuietPeriodMs,
    /**
     * Функция для обновления значения поиска
     * @param _ - аккумулятор не используется
     * @param query - новое значение поиска
     */
    reducer: (_, query: string) => query
  });
};
