import { ReactNode } from 'react';

import { Box, Stack, SxProps, Theme, Typography } from '@mui/material';

interface IProps {
  children?: ReactNode;
  header?: string;
  imgSrc?: string;
  imgAlt?: string;
  imgSx?: SxProps<Theme>;
  wrapperSx?: SxProps<Theme>;
}

/**
 * Заглушка с картинкой
 * @param root0 - пропсы
 * @param root0.children - дочерние элементы
 * @param root0.header - заголовок для заглушки
 * @param root0.imgSrc - ссылка на картинку
 * @param root0.imgAlt - alt описание для картинки
 * @param root0.imgSx - стили для картинки
 * @param root0.wrapperSx - стили для обертки
 */
export const PlaceHolderWithImage = ({
  children,
  header,
  imgSrc,
  imgAlt = 'Изображение заглушка',
  imgSx,
  wrapperSx,
  ...otherProps
}: IProps) => {
  return (
    <Stack
      flex={1}
      alignItems='center'
      justifyContent='flex-start'
      gap={4}
      mt={13}
      sx={wrapperSx}
      {...otherProps}
    >
      <Typography variant='h5' textAlign='center'>
        {header}
      </Typography>
      {children}
      {imgSrc && (
        <Box
          component='img'
          src={imgSrc}
          alt={imgAlt}
          sx={{
            height: '100%',
            width: '100%',
            objectFit: 'cover',
            ...imgSx
          }}
        />
      )}
    </Stack>
  );
};
