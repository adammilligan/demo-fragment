import { ReactNode } from 'react';

import { Box, SxProps, Theme, Typography } from '@mui/material';

type TConditionProps =
  | { title: string; renderLeftSlot?: never }
  | { title?: never; renderLeftSlot: () => ReactNode };

interface IProps {
  renderRightSlot?: () => ReactNode;
  containerStyles?: SxProps<Theme>;
}

/**
 * Хэдер
 * @param root0 - Пропсы
 * @param root0.title - Заголовок
 * @param root0.containerStyles - Стили контейнера
 * @param root0.renderLeftSlot - Левый слот
 * @param root0.renderRightSlot - Правый слот
 */
export const Header = ({
  title,
  renderLeftSlot,
  renderRightSlot,
  containerStyles
}: IProps & TConditionProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        maxWidth: 1312,
        width: '100%',
        mb: 5,
        ...containerStyles
      }}
    >
      {title && <Typography variant='h5'>{title}</Typography>}
      {renderLeftSlot && renderLeftSlot()}

      {renderRightSlot && renderRightSlot()}
    </Box>
  );
};
