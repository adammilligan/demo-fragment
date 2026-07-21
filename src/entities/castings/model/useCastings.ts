import { useQuery } from '@tanstack/react-query';

import { useErrorEffect } from '@/shared/lib/errors';

import { API_URLS } from '@/shared/api/main';

import { getCastings } from '../api/getCastings';

type TCastingListVariant = 'new' | 'all';

interface IUseCastingParams {
  variant: TCastingListVariant;
  projectId?: number;
  page?: number;
  perPage?: number;
  responseStatuses?: string[];
  status?: string;
}

/**
 * Хук для загрузки кастингов
 * @param root0 параметры хука
 * @param root0.variant - какую коллекцию кастингов загрузить(все или новые)
 * @param root0.page - текущая страницы(по умолчанию 1)
 * @param root0.perPage - количество кастингов на странице(по умолчанию 10)
 * @param root0.projectId - id проекта по которому искать кастинги
 * @param root0.responseStatuses - опциональный параметр, принимает массив статусов кастингов, которые нужно получить
 * @param root0.status - статут кастинга
 */
export const useCastings = ({
  variant,
  page = 1,
  perPage = 10,
  projectId,
  responseStatuses,
  status
}: IUseCastingParams) => {
  const newCastingsQueryKey = API_URLS.castings.list.new;

  const allCastingsQueryKey = API_URLS.castings.list.all;

  const {
    data: castingsData,
    error,
    isLoading
  } = useQuery({
    queryKey: [
      variant === 'new' ? newCastingsQueryKey : allCastingsQueryKey,
      page,
      perPage,
      projectId,
      responseStatuses,
      status
    ],
    /**
     * Получение кастингов
     */
    queryFn: getCastings
  });

  useErrorEffect(error);

  const totalItems = castingsData?.total_items || 0;

  return { castingsData, totalItems, isLoading };
};
