import { ReactNode } from 'react';

import { Box, Card, CardProps, Typography } from '@mui/material';

interface IProps {
  items: ReactNode[];
  header?: string;
}

/**
 * Сетка медиа файлов
 * @param root0 Пропсы
 * @param root0.items Список медиа файлов для отображения
 * @param root0.sx Стили
 * @param root0.header - заголовок
 */
export const MediaList = ({
  items,
  header,
  sx,
  ...otherProps
}: IProps & CardProps) => {
  return (
    <Card
      sx={{ width: '100%', p: '24px 36px', flex: 1, overflow: 'auto', ...sx }}
      {...otherProps}
    >
      {header && (
        <Box mb={4}>
          <Typography variant='h8' sx={{ fontSize: '14px', fontWeight: 500 }}>
            {header}
          </Typography>
        </Box>
      )}
      <Box
        display='grid'
        gridTemplateColumns='repeat(auto-fill, 225px)'
        gap={2}
        width='100%'
        justifyContent='flex-start'
      >
        {items.map((item, index) => (
          <Box key={index}>{item}</Box>
        ))}
      </Box>
    </Card>
  );
};
