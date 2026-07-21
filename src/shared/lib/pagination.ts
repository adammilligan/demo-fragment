import { useEffect, useState } from 'react';

import { useLocation } from 'react-router-dom';
import {
  NumberParam,
  StringParam,
  UrlUpdateType,
  useQueryParam,
  useQueryParams
} from 'use-query-params';

/**
 * Хук с логикой пагинации
 * @param resetKey - ключ для сброса данных
 */
export const usePagination = (resetKey: string = 'tab') => {
  const [isLoadMoreActive, setIsLoadMoreActive] = useState(false);
  const [pageParam, setPage] = useQueryParam('page', NumberParam);
  const [perPageParam, setPerPage] = useQueryParam('limit', NumberParam);

  // Получаем значение resetKey из query-параметров
  const [queryParams] = useQueryParams({ [resetKey]: StringParam });
  const resetKeyValue = queryParams[resetKey];

  const location = useLocation();

  const page = pageParam || 1;
  const perPage = perPageParam || 10;

  /**
   * Изменение количество айтемов на странице
   * @param newPerPage - количество айтемов
   * @param urlUpdateType - тип обновление url
   */
  const changePerPage = (newPerPage: number, urlUpdateType?: UrlUpdateType) => {
    setPerPage(newPerPage, urlUpdateType);
    setPage(1, 'replaceIn');
    setIsLoadMoreActive(false);
  };

  /**
   * Переход на новую страницу
   * @param value - Номер новой страницы
   * @param urlUpdateType - тип обновление url
   */
  const changePage = (value: number, urlUpdateType?: UrlUpdateType) => {
    setIsLoadMoreActive(false);
    setPage(value, urlUpdateType);
  };

  /**
   * Загрузка дополнительных элементов путем переключения следующей страницы и добавления флага
   */
  const loadMoreElements = () => {
    setIsLoadMoreActive(true);
    setPage(page + 1);
  };

  // Сброс при изменении resetKey чтобы не было дубликатов при переключении табов
  useEffect(() => {
    setIsLoadMoreActive(false);
  }, [resetKeyValue]);

  useEffect(() => {
    /**
     * Подписка на события кнопок "Назад" и "Вперед", сбрасываем доп загрузку элементов для предотвращения дубликатов
     */
    const handlePopState = () => {
      setIsLoadMoreActive(false);
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [location.pathname]);

  return {
    perPage,
    page,
    changePerPage,
    changePage,
    isLoadMoreActive,
    loadMoreElements
  };
};

/**
 * Интерфейс для элементов с id
 */
export interface IWithId {
  id: number | string;
}

/**
 * Хук, который при обновлении данных с API, если нажата кнопка "показать ещё", добавляет их к уже загруженным
 * @param data - отображаемые данные
 * @param isLoadMoreActive - флаг, если нажата кнопка "Показать ещё"
 */
export const useLoadMoreEffect = <T extends IWithId>(
  data: T[] | undefined,
  isLoadMoreActive: boolean
) => {
  const [allData, setAllData] = useState<T[]>([]);

  // При обновлении данных с API, добавляем их к уже загруженным
  useEffect(() => {
    if (data) {
      if (isLoadMoreActive) {
        // Если нажата "Показать ещё", добавляем данные к уже существующим
        setAllData(prevData => {
          // Создаем set для быстрой проверки наличия id
          const existingIds = new Set(prevData.map(item => item.id));

          // Фильтруем, оставляя только элементы с уникальными id
          const newData = data.filter(item => !existingIds.has(item.id));

          // Добавляем отфильтрованные подгруженные элементы к существующим
          return [...prevData, ...newData];
        });
      } else {
        // Если происходит обычное переключение страницы, заменяем данные
        setAllData(data);
      }
    }
  }, [data, isLoadMoreActive]);

  return {
    allData
  };
};
