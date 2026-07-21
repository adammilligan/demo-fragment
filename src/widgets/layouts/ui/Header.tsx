import { ReactNode } from 'react';

import { Box, StackProps } from '@mui/material';

import {
  ITextFieldSearchProps,
  TextFieldSearch
} from '@/shared/ui/components/textfield/TextFieldSearch';

import {
  NotificationsLayout,
  TNotificationTypeTheme
} from '@/entities/notifications';

import { TLayoutTypeTheme } from './Layout';

const notificationColorTypes: Record<TLayoutTypeTheme, TNotificationTypeTheme> =
  {
    light: 'dark',
    dark: 'light'
  };

interface IProps {
  type: TLayoutTypeTheme;
  upSlot?: ReactNode;
  searchValue: string;
  setSearchValue: (value: string) => void;
  onSubmit: () => void;
  notificationsCount: number;
  isLoading: boolean;
  slotProps?: {
    headerWrapper?: StackProps;
    searchWrapper?: ITextFieldSearchProps;
    actionsWrapper?: StackProps;
  };
}

/**
 * Компонент хедера для страниц
 * @param root0 - Пропсы
 * @param root0.type - Тип темы
 * @param root0.upSlot - Слот для контента хедера
 * @param root0.searchValue - Текущее значение поиска
 * @param root0.setSearchValue - Функция для обновления значения поиска
 * @param root0.onSubmit - Функция для обработки отправки поиска
 * @param root0.notificationsCount - Количество непрочитанных уведомлений
 * @param root0.isLoading - Состояние загрузки уведомлений
 * @param root0.slotProps - Пропсы для различных оберток
 */
export const LayoutsHeader = ({
  type,
  upSlot,
  searchValue,
  setSearchValue,
  onSubmit,
  notificationsCount,
  isLoading,
  slotProps
}: IProps) => (
  <Box
    display='flex'
    flexDirection='row'
    justifyContent='space-between'
    alignItems='center'
    width='100%'
    mb={6}
    px={type === 'dark' ? 6 : 0}
    minHeight={48}
    gap={4}
    {...slotProps?.headerWrapper}
  >
    <Box
      display='flex'
      alignItems='center'
      flexShrink={0}
      height='100%'
      width='50%'
    >
      {upSlot}
    </Box>
    <Box
      display='flex'
      alignItems='center'
      height='100%'
      flexGrow={1}
      gap={8}
      {...slotProps?.actionsWrapper}
    >
      <TextFieldSearch
        sx={{
          flexGrow: 1,
          flexShrink: 1,
          justifyContent: 'flex-end'
        }}
        value={searchValue}
        setValue={setSearchValue}
        onSubmit={onSubmit}
        {...slotProps?.searchWrapper}
      />
      <NotificationsLayout
        type={notificationColorTypes[type]}
        count={notificationsCount}
        isLoading={isLoading}
      />
    </Box>
  </Box>
);
