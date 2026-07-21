import { ReactNode } from 'react';

import {
  Box,
  Stack,
  SxProps,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { indigo } from '@mui/material/colors';

interface IProps {
  title: string;
  description: string;
  rightSlot?: ReactNode;
  wrapperSx?: SxProps<Theme>;
}

/**
 * Компонент информации в футере карточки кастинга
 * @param root0 - пропсы
 * @param root0.title - заголовок
 * @param root0.description - описание
 * @param root0.rightSlot - слот с контентом с правой стороны
 * @param root0.wrapperSx - стили для обертки
 */
export const CastingCardFooterInfo = ({
  title,
  description,
  wrapperSx,
  rightSlot
}: IProps) => {
  const { palette } = useTheme();

  return (
    <Box display='flex' gap={2} height={44} sx={wrapperSx}>
      <Stack gap={2} alignSelf='center'>
        <Typography
          color={indigo[700]}
          fontWeight={500}
          fontSize={12}
          lineHeight={1}
          sx={{ textWrap: 'nowrap' }}
        >
          {title}
        </Typography>

        <Typography
          variant='body/roboto/12'
          color={palette.text.secondary}
          sx={{ textWrap: 'nowrap' }}
        >
          {description}
        </Typography>
      </Stack>
      {rightSlot && rightSlot}
    </Box>
  );
};
