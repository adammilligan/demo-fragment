import { Typography, useTheme } from '@mui/material';

/**
 * Отрисовка значения кастомного плейсхолдера для селекта
 */
export const SelectPlaceholder = () => {
  const { palette } = useTheme();
  return (
    <Typography variant='body/roboto/16' color={palette.text.secondary}>
      Выбрать...
    </Typography>
  );
};
