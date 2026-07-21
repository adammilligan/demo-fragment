import { QueryFunction } from '@tanstack/react-query';

import { handleErrors } from '@/shared/lib/errors';

import { apiWrapper } from '@/shared/api/main';

import { IErrorResponseData } from '@/shared/types/error';

import { ITopProject } from '../model/types/Project';

interface IResponse {
  projects: ITopProject[];
}

/**
 * Получение категорий проекта
 * @param params - Объект ключа запроса.
 * @param params.queryKey - массив содержащий базовый url
 */
export const getTopProjects: QueryFunction<IResponse> = async ({
  queryKey
}) => {
  const queryUrl = queryKey[0] as string;

  const response = await apiWrapper.get<IResponse, IErrorResponseData>(
    queryUrl
  );

  if (!response.ok) {
    const { mainError } = handleErrors(response);

    throw new Error(mainError);
  }

  return response.data || ({} as IResponse);
};
