import {
  useMutation,
  UseMutationResult,
  useQueryClient
} from '@tanstack/react-query';

import { useCustomAlerts } from '@/shared/lib/alert';

import { API_URLS } from '@/shared/api/main';

import { bookmarkFavoriteUser } from '../api/bookmarkFavoriteUser';

interface IBookmarkMutationParams {
  id: number;
  action: 'add' | 'remove';
}

/**
 * Мутация для добавления/удаления юзера в избранном
 */
export const useBookmarkFavoriteUserMutation = (): UseMutationResult<
  unknown,
  Error,
  IBookmarkMutationParams
> => {
  const { showCustomAlert } = useCustomAlerts();
  const queryClient = useQueryClient();

  return useMutation({
    /**
     * Мутация добавления/удаления юзера в избранное
     * @param root0 - пропсы
     * @param root0.id - id юзера
     * @param root0.action - тип действия 'add' | 'remove'
     */
    mutationFn: ({ id, action }: IBookmarkMutationParams) =>
      bookmarkFavoriteUser(id, action),
    /**
     * Отображение ошибки мутации
     * @param error Ошибка
     */
    onError: error => {
      showCustomAlert(error.message, { severity: 'error' });
    },
    /**
     * При удачном обновлении юзера в избранном
     */
    onSuccess: async () => {
      queryClient.invalidateQueries({
        queryKey: [API_URLS.bookmarks.list.users],
        exact: false
      });
    }
  });
};
