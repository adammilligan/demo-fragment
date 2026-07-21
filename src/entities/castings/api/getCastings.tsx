import { QueryFunction } from '@tanstack/react-query';

import { handleErrors } from '@/shared/lib/errors';

import { apiWrapper } from '@/shared/api/main';

import { IErrorResponseData } from '@/shared/types/error';

import { ICastingsResponse } from '../model/types/casting';

/**
 * Получение Кастингов
 * @param params - Объект ключа запроса.
 * @param params.queryKey - массив содержащий базовый url
 */
export const getCastings: QueryFunction<ICastingsResponse> = async ({
  queryKey
}) => {
  const queryUrl = queryKey[0] as string;
  const page = queryKey[1] as number;
  const perPage = queryKey[2] as number;
  const projectId = queryKey[3] as number;
  const responseStatuses = queryKey[4] as string[];
  const status = queryKey[5] as string;

  const response = await apiWrapper.get<ICastingsResponse, IErrorResponseData>(
    queryUrl,
    {
      page,
      per_page: perPage,
      project_id: projectId,
      response_statuses: responseStatuses,
      status: status
    }
  );

  if (!response.ok) {
    const { mainError } = handleErrors(response);

    throw new Error(mainError);
  }

  return response.data || ({} as ICastingsResponse);
};
