import { QueryParamConfigMap, useQueryParams } from 'use-query-params';

/**
 * Хук для работы с квери-параметрами
 * @param params - объект параметров
 */
export const useHookQueryParams = <T extends QueryParamConfigMap>(
  params: T
) => {
  const [queryParams, setQueryParams] = useQueryParams(params);

  /**
   * Функция сбрасывает переданные квери-параметры
   */
  const resetSearchParams = () => {
    const newQueryParams = { ...queryParams };
    Object.keys(params).forEach(paramName => {
      newQueryParams[paramName as keyof T] = undefined as ReturnType<
        T[keyof T]['decode']
      >;
    });
    setQueryParams(newQueryParams);
  };

  return { resetSearchParams };
};
