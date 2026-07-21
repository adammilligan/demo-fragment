import { handleErrors } from '@/shared/lib/errors';

import { API_URLS, apiWrapper } from '@/shared/api/main';

import { IErrorResponseData } from '@/shared/types/error';

/**
 * Добавить кастинг в избранное, либо удалить из избранного
 * @param action - принимает:'add' | 'remove', т.е. добавить или удалить кастинг из избранного
 * @param id - id кастинга
 */
export const bookmarkFavoriteCasting = async (
  action: 'add' | 'remove',
  id: number
) => {
  const response =
    action === 'add'
      ? await apiWrapper.post<unknown, IErrorResponseData>(
          API_URLS.bookmarks.addCasting(id)
        )
      : await apiWrapper.delete<unknown, IErrorResponseData>(
          API_URLS.bookmarks.removeCasting(id)
        );

  if (!response.ok) {
    const { mainError } = handleErrors(response);
    throw new Error(mainError);
  }

  return response.data || ({} as unknown);
};
