import { ReactNode } from 'react';

import { Box, Stack } from '@mui/material';

import GirlInPhone from '@/shared/ui/images/GirlInPhone.webp';

interface IProps {
  children?: ReactNode;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
}

/**
 * Лэйаут для страниц авторизации/регистрации
 * @param root0 Пропсы
 * @param root0.image Картинка
 * @param root0.children Дочерние элементы
 * @param root0.imageHeight Высота картинки
 * @param root0.imageWidth Ширина картинки
 */
export const LayoutAuth = ({
  image = GirlInPhone,
  imageHeight = 377,
  imageWidth = 345,
  children
}: IProps) => {
  return (
    <Stack
      flexDirection='row'
      flex={1}
      justifyContent='center'
      alignItems='center'
      gap='300px'
    >
      <Box
        component='img'
        src={image}
        height={imageHeight}
        width={imageWidth}
        sx={{ display: { xs: 'none', lg: 'block' } }}
      />

      <Stack alignItems='center' textAlign='center' gap={8}>
        {children}
      </Stack>
    </Stack>
  );
};
