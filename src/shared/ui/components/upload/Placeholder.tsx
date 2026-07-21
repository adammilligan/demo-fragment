import { Typography, useTheme } from '@mui/material';
import type { BoxProps } from '@mui/material/Box';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import UploadFileIcon from '@/shared/ui/icons/UploadFile.svg';

interface IProps {
  description: string;
}

/**
 * Плейсхолдер поля загрузки
 * @param root0 Пропсы
 * @param root0.description Описание
 */
export const UploadPlaceholder = ({
  description,
  ...other
}: BoxProps & IProps) => {
  const { palette } = useTheme();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'center'
      }}
      {...other}
    >
      <UploadFileIcon style={{ marginBottom: 16 }} />

      <Stack spacing={1} sx={{ textAlign: 'center' }}>
        <Typography variant='h6'>
          <Typography
            sx={{
              display: 'inline',
              mr: 1.5,
              color: palette.primary.main,
              textDecoration: 'underline'
            }}
          >
            Выберите
          </Typography>
          {''}
          или перетащите файл
        </Typography>
        <Typography sx={{ typography: 'body2', color: 'text.secondary' }}>
          {description}
        </Typography>
      </Stack>
    </Box>
  );
};
