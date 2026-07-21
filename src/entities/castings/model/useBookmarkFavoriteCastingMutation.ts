import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';

import { useCustomAlerts } from '@/shared/lib/alert';

import { API_URLS } from '@/shared/api/main';

import { bookmarkFavoriteCasting } from '../api/bookmarkFavoriteCasting';

/**
 * Мутация для добавления/удаления кастинга в избранном
 * @param action - действие 'add' | 'remove'
 */
export const useBookmarkFavoriteCastingMutation = (
  action: 'add' | 'remove'
): UseMutationResult<unknown, Error, number> => {
  const { showCustomAlert } = useCustomAlerts();

  const queryClient = useQueryClient();

  return useMutation({
    /**
     * Мутация добавления/удаления кастинга в избранное
     * @param id - id кастинга
     */
    mutationFn: (id: number) => bookmarkFavoriteCasting(action, id),
    /**
     * Отображение ошибки мутации
     * @param error Ошибка
     */
    onError: error => {
      showCustomAlert(error.message, { severity: 'error' });
    },
    /**
     * После успешного выполнения мутации добавления/удаления кастинга в избранном
     */
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [API_URLS.bookmarks.list.castings],
        exact: false
      });
    }
  });
};
