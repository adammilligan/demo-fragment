import { useNavigate } from 'react-router-dom';
import { UrlUpdateType, useQueryParam } from 'use-query-params';

interface IPropsOption {
  paramName?: string;
  isQueryParam?: boolean;
  urlSearchParams?: Record<string, string>;
}

/**
 * Хук для инициализации табов
 * @param tabsKeys - массив ключей табов
 * @param options - Опциональный параметры табов
 * @param options.paramName - имя параметра в URL (по умолчанию 'second_tab')
 * @param options.isQueryParam - флаг взаимодейстсвие табов с query параметрами
 * @param options.urlSearchParams - query Параметры которые нужно вставить при переходе на страницу
 */
export const useTabsInit = <T extends string>(
  tabsKeys: readonly T[] | T[],
  {
    paramName = 'tab',
    isQueryParam = false,
    urlSearchParams = {}
  }: IPropsOption = {}
) => {
  const [activeTab, setActiveTab] = useQueryParam<T>(paramName);
  const navigate = useNavigate();

  // Проверяем, что активный таб является валидным значением из массива tabsKeys
  const safeActiveTab =
    activeTab && tabsKeys.includes(activeTab) ? activeTab : tabsKeys[0];

  return {
    safeActiveTab,
    /**
     * Изменения таба
     * @param value - Значение
     * @param urlUpdateType - тип
     */
    setActiveTab: (value: T, urlUpdateType?: UrlUpdateType) => {
      if (isQueryParam) {
        setActiveTab(value, urlUpdateType);
      } else {
        const searchParams = new URLSearchParams({
          ...urlSearchParams,
          [paramName]: value
        });

        navigate(`${window.location.pathname}?${searchParams}`);
      }
    }
  };
};
