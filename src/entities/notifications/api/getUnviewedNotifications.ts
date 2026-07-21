import { QueryFunction } from '@tanstack/react-query';

import { handleErrors } from '@/shared/lib/errors';

import { apiWrapper } from '@/shared/api/main';

import { IErrorResponseData } from '@/shared/types/error';

import { IUnviewedNotificationsResponse } from '@/entities/notifications/model/types/notifications';

/**
 * Получение количества непрочитанные уведомления
 * @param root0 - параметры запроса
 * @param root0.queryKey - массив, содержащий URL запроса
 */
export const getUnviewedNotifications: QueryFunction<
  IUnviewedNotificationsResponse
> = async ({ queryKey }) => {
  const queryUrl = queryKey[0] as string;

  const response = await apiWrapper.get<
    IUnviewedNotificationsResponse,
    IErrorResponseData
  >(queryUrl);

  if (!response.ok) {
    const { mainError } = handleErrors(response);

    throw new Error(mainError);
  }

  return response.data || ({} as IUnviewedNotificationsResponse);
};
