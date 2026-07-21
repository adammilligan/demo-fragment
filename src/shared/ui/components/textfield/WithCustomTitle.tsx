import { ReactNode } from 'react';

import {
  Stack,
  SxProps,
  Theme,
  Typography,
  TypographyProps
} from '@mui/material';

interface IProps {
  children?: ReactNode;
  title?: string;
  color?: string;
  isSmallTitle?: boolean;
  variant?: TVariantsWithCustomTitle;
}

export type TVariantsWithCustomTitle = 'outside' | 'inside';

type TMappingVariant = {
  variant: TypographyProps['variant'];
  sx?: SxProps<Theme>;
};

const mappingVariants: Record<TVariantsWithCustomTitle, TMappingVariant> = {
  outside: { variant: 'subtitle1', sx: undefined },
  inside: {
    variant: 'body/montserrat/12',
    sx: {
      top: '15px',
      position: 'relative',
      zIndex: 10,
      background: 'white',
      width: 'fit-content',
      left: '9px',
      px: 1.5
    }
  }
};

/**
 *  Обертка для вывода заголовка нат ипутом
 * @param root0 Пропсы
 * @param root0.title Заголовок
 * @param root0.color Цвет
 * @param root0.children Дочерние элементы
 * @param root0.variant - вариант отображения заголовка
 */
export const WithCustomTitle = ({
  title,
  color = 'white',
  variant = 'outside',
  children
}: IProps) => {
  return (
    <Stack textAlign='left' gap={2}>
      {title && (
        <Typography
          color={color}
          lineHeight={1.2}
          {...mappingVariants[variant]}
        >
          {title}
        </Typography>
      )}

      {children}
    </Stack>
  );
};
