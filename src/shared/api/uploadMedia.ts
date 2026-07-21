import { handleErrors, imageErrorHandler } from '@/shared/lib/errors';

import { API_URLS, apiWrapper } from '@/shared/api/main';

import { IErrorResponseData } from '@/shared/types/error';

interface IProps {
  type: 'video' | 'photo';
  userId: number;
  uploadData:
    | {
        videos_attributes: Record<string, unknown>[];
      }
    | { images_attributes: Record<string, unknown>[] };
}

/**
 * Обновление медиафайлов в галерее пользователя
 * @param root0 - пропсы компонента
 * @param root0.type - тип медиафайлов
 * @param root0.userId - id пользователя
 * @param root0.uploadData - данные для сохранения
 */
export const uploadMedia = async ({ type, userId, uploadData }: IProps) => {
  const response = await apiWrapper.patch<unknown, IErrorResponseData>(
    API_URLS.users.item.show(userId),
    uploadData,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );

  if (!response.ok) {
    if (type === 'video') {
      const { mainError, modelErrors } = handleErrors<{
        'videos.published_at': string[];
      }>(response, 'user');

      const publishError = modelErrors?.['videos.published_at'];

      if (publishError) {
        throw new Error(publishError[0]);
      }

      throw new Error(mainError);
    } else {
      imageErrorHandler(response);
    }
  }

  return response.data || ({} as unknown);
};
