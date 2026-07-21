import { ReactNode } from 'react';

import { Box, Stack } from '@mui/material';

import { SIDEBAR_WIDTH } from '@/shared/ui/constants';

interface IProps {
  children: ReactNode;
  sidebar: ReactNode;
}

/**
 * Основной лэйаут с сайдбаром
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 * @param root0.sidebar Сайдбар
 */
export const LayoutWithSidebar = ({ children, sidebar }: IProps) => {
  return (
    <Stack flex={1} overflow='hidden'>
      {sidebar}

      <Box flex={1} display='flex' ml={`${SIDEBAR_WIDTH}px`} overflow='auto'>
        {children}
      </Box>
    </Stack>
  );
};
