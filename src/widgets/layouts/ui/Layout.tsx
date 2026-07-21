import { ReactNode, useState } from 'react';

import { Stack, StackProps, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { encodeQueryParams, StringParam } from 'use-query-params';

import { ITextFieldSearchProps } from '@/shared/ui/components/textfield/TextFieldSearch';

import { TRole } from '@/shared/types/role';

import { ACTOR_ROUTES, DIRECTOR_ROUTES, ROUTES } from '@/shared/constants';

import { useGetUnviewedNotifications } from '@/entities/notifications';
import { useRole } from '@/entities/user';

import { LayoutsHeader } from './Header';

export type TLayoutTypeTheme = 'light' | 'dark';

interface IProps {
  children?: ReactNode;
  type?: TLayoutTypeTheme;
  searchComponent?: ReactNode;
  upSlot?: ReactNode;
  downSlot?: ReactNode;
  aboveHeaderSlot?: ReactNode;
  maxWidth?: number;
  slotProps?: {
    contentWrapper?: StackProps;
    headerWrapper?: StackProps;
    searchWrapper?: ITextFieldSearchProps;
    actionsWrapper?: StackProps;
  };
}

/**
 * Получения пути для последующией навигации после нажатия поиска
 * @param role Роль юзера
 * @param searchValue значение из поиска
 */
const getPathToNavigateBySearch = (role: TRole, searchValue: string) => {
  let path: string = ROUTES.root;
  let encodedQuery = {};

  if (role === 'director') {
    encodedQuery = encodeQueryParams(
      { name: StringParam },
      { name: JSON.stringify(searchValue) }
    );
    path = DIRECTOR_ROUTES.actors.index.route;
  } else {
    encodedQuery = encodeQueryParams(
      { name: StringParam, tab: StringParam },
      {
        name: JSON.stringify(searchValue),
        tab: ACTOR_ROUTES.events.index.tabs.castings.route
      }
    );
    path = ACTOR_ROUTES.events.index.route;
  }

  const searchParams = new URLSearchParams(
    encodedQuery as Record<string, string>
  );

  return `${path}?${searchParams}`;
};

/**
 * Лайаут страницы с белым бэкграундом и хэдэром
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 * @param root0.slotProps Пропсы элементов
 * @param root0.upSlot - Слот для загоовка
 * @param root0.downSlot - Слои для описания
 * @param root0.type - Цветовая схема layout
 * @param root0.maxWidth - Ширина контейнера
 * @param root0.aboveHeaderSlot - Слот для элементов над хэдэром
 */
export const Layout = ({
  children,
  upSlot,
  downSlot,
  aboveHeaderSlot,
  slotProps,
  type = 'light',
  maxWidth = 1322
}: IProps) => {
  const { palette } = useTheme();
  const { unviewedNotificationsCount, isLoading } =
    useGetUnviewedNotifications();
  const [searchValue, setSearchValue] = useState('');
  const role = useRole();
  const navigate = useNavigate();

  /**
   * Событие при нажатии на поиск
   */
  const onSubmit = () => {
    navigate(getPathToNavigateBySearch(role, searchValue));
  };

  const backgroundTypes = {
    light: palette.custom.background,
    dark: undefined
  };

  return (
    <Stack
      id='scroll'
      bgcolor={backgroundTypes[type]}
      flex={1}
      pt={8}
      pb={type === 'dark' ? 0 : 8}
      px={type === 'dark' ? 0 : 6}
      alignItems='center'
      overflow='auto'
    >
      <Stack
        maxWidth={maxWidth}
        width='100%'
        alignItems='center'
        flex={1}
        {...slotProps?.contentWrapper}
      >
        {aboveHeaderSlot}
        <LayoutsHeader
          type={type}
          upSlot={upSlot}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          onSubmit={onSubmit}
          notificationsCount={unviewedNotificationsCount}
          isLoading={isLoading}
          slotProps={slotProps}
        />
        {downSlot}
        {children}
      </Stack>
    </Stack>
  );
};
