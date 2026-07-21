import { useLayoutEffect, useState } from 'react';

import { Shadows } from '@mui/material';
import { FieldValues, useFormContext } from 'react-hook-form';
import { isDeepEqual } from 'remeda';
import {
  DecodedValueMap,
  QueryParamConfigMap,
  UrlUpdateType
} from 'use-query-params';

import { useTabsInit } from './useTabsInit';

interface IUseFiltersSyncProps<
  T extends string,
  P extends QueryParamConfigMap,
  F extends FieldValues
> {
  queryParams: DecodedValueMap<P>;
  safeActiveTab: T;
  currentActiveTab: string;
  setCurrentActiveTab: (tab: string) => void;
  defaultFilterValues: F;
  changePerPage: (perPage: number, urlUpdateType?: UrlUpdateType) => void;
  changePage: (page: number, urlUpdateType?: UrlUpdateType) => void;
  onResetChange?: () => void;
}

interface IUseTabsAndFiltersSyncProps<
  T extends string,
  P extends QueryParamConfigMap,
  F extends FieldValues
> {
  tabsKeys: readonly T[];
  queryParams: DecodedValueMap<P>;
  defaultFilterValues: F;
  filtersQueryParamsConfig: P;
  paginationInfo: {
    changePerPage: (perPage: number) => void;
    changePage: (page: number) => void;
  };
  onResetChange?: () => void;
  mainActiveTab: string;
}

/**
 * Хук для синхронизации табов и фильтров
 * @param root0 - пропсы
 * @param root0.tabsKeys - ключи табов
 * @param root0.queryParams - query-параметры
 * @param root0.defaultFilterValues - значения по умолчанию для фильтров
 * @param root0.paginationInfo - информация о пагинации
 * @param root0.onResetChange - функция для выполнения при сбросе фильтров
 * @param root0.mainActiveTab - основной таб
 */
export const useTabsAndFiltersSync = <
  T extends string,
  P extends QueryParamConfigMap,
  F extends FieldValues
>({
  tabsKeys,
  queryParams,
  defaultFilterValues,
  paginationInfo,
  mainActiveTab,
  onResetChange
}: IUseTabsAndFiltersSyncProps<T, P, F>) => {
  const {
    safeActiveTab: safeSecondActiveTab,
    setActiveTab: setSecondActiveFilterTab
  } = useTabsInit<T>(tabsKeys, {
    paramName: 'second_tab',
    urlSearchParams: {
      tab: mainActiveTab
    }
  });

  const [currentSecondActiveTab, setCurrentSecondActiveTab] =
    useState<string>(safeSecondActiveTab);

  const { isFilterOptionsReady } = useFiltersSync({
    queryParams,
    safeActiveTab: safeSecondActiveTab,
    currentActiveTab: currentSecondActiveTab,
    setCurrentActiveTab: setCurrentSecondActiveTab,
    defaultFilterValues,
    changePerPage: paginationInfo.changePerPage,
    changePage: paginationInfo.changePage,
    onResetChange
  });

  return {
    safeSecondActiveTab,
    setSecondActiveFilterTab,
    isFilterOptionsReady
  };
};

/**
 * Хук для синхронизации фильтров с query-параметрами
 * @param root0 - пропсы
 * @param root0.queryParams - query-параметры
 * @param root0.safeActiveTab - безопасный активный таб
 * @param root0.currentActiveTab - текущий активный таб
 * @param root0.defaultFilterValues - значения по умолчанию для фильтров
 * @param root0.onResetChange - функция для выполнения при сбросе фильтров
 */
export const useFiltersSync = <
  T extends string,
  P extends QueryParamConfigMap,
  F extends FieldValues
>({
  queryParams,
  safeActiveTab,
  currentActiveTab,
  defaultFilterValues,
  onResetChange
}: IUseFiltersSyncProps<T, P, F>) => {
  const { reset } = useFormContext();
  const [isFilterOptionsReady, setIsFilterOptionsReady] = useState(false);

  useLayoutEffect(() => {
    if (safeActiveTab !== currentActiveTab) {
      onResetChange?.();
    }
    setIsFilterOptionsReady(false);
  }, [queryParams, reset, safeActiveTab]);

  // Эффект для установки значений из query-параметров
  useLayoutEffect(() => {
    if (!isFilterOptionsReady) {
      const queryValues = parseQueryParamsToFormValues(queryParams);

      reset({ ...defaultFilterValues, ...queryValues });

      setIsFilterOptionsReady(true);
    }
  }, [isFilterOptionsReady]);

  return { isFilterOptionsReady };
};

/**
 * Возвращает стили для карточки фильтров
 * @param shadows - тени
 */
export const getFiltersCardStyles = (shadows: Shadows) => ({
  borderWidth: 0,
  p: 0,
  pb: 6,
  width: { xs: '100%', lg: 390 },
  height: 'auto',
  boxShadow: shadows[2]
});

/**
 * Проверяет, нужно ли сбрасывать значение параметра
 * @param value - значение параметра
 * @param defaultValue - значение по умолчанию
 * @returns true если значение нужно сбросить
 */
export const shouldResetValue = <T>(
  value: T,
  defaultValue: T | undefined
): boolean => {
  return defaultValue !== undefined && isDeepEqual(value, defaultValue);
};

/**
 * Обработка фильтров (Установка/Сброс квери параметров)
 * @param data - данные формы фильтров
 * @param setQueryParams - функция для установки квери параметров
 * @param defaultValues - объект с значениями по умолчанию для сравнения
 * @param defaultKeys - ключи полей, которые нужно сравнивать с значениями по умолчанию
 */
export const processFilters = <T extends Record<string, unknown>>(
  data: T,
  setQueryParams: (params: Record<string, string | undefined>) => void,
  defaultValues: Partial<T> = {},
  defaultKeys: (keyof T)[] = []
): void => {
  for (const key in data) {
    const keyTyped = key as keyof T;
    const value = data[keyTyped];
    const defaultValue = defaultValues[keyTyped];

    // Проверяем, нужно ли сравнивать с значением по умолчанию
    const isShouldCheckDefault = defaultKeys.includes(keyTyped);

    if (isShouldCheckDefault && shouldResetValue(value, defaultValue)) {
      setQueryParams({ [keyTyped]: undefined });
      continue;
    }

    if (!!value && (Array.isArray(value) ? value.length > 0 : true)) {
      const queryValue = JSON.stringify(value);
      setQueryParams({ [keyTyped]: queryValue });
    } else {
      setQueryParams({ [keyTyped]: undefined });
    }
  }
};

/**
 * Парсит query параметры в типизированные значения формы
 * @param queryParams - объект с query параметрами
 * @returns объект с типизированными значениями формы
 */
export const parseQueryParamsToFormValues = <T extends object>(
  queryParams: Record<string, unknown>
): Partial<T> => {
  const formValues: Partial<T> = {};

  for (const key in queryParams) {
    const value = queryParams[key];

    if (value !== undefined) {
      formValues[key as keyof T] = JSON.parse(value as string);
    }
  }

  return formValues;
};
