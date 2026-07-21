import { SxProps, Theme, Typography, useTheme } from '@mui/material';
import Box from '@mui/material/Box';
import Stack, { StackProps } from '@mui/material/Stack';

import { IBasePhoto } from '@/shared/types/project';

import { RemoveButton } from './RemoveButton';

type FileThumbnailProps = StackProps & {
  file: File | IBasePhoto;
  sx?: SxProps<Theme>;
  onRemove?: () => void;
  isDisabled?: boolean;
};

type FileType = 'img' | 'video' | 'unknown';

/**
 * Превьюшка файла
 * @param root0 Пропсы
 * @param root0.sx Стили
 * @param root0.file Файл
 * @param root0.onRemove Удаление файла
 * @param root0.isDisabled Заблокировано ли удаление
 */
export const FileThumbnail = ({
  sx,
  file,
  onRemove,
  isDisabled = false,
  ...other
}: FileThumbnailProps) => {
  const { palette } = useTheme();

  let previewUrl = '';
  let fileType: FileType = 'img';

  if (file instanceof File) {
    previewUrl = URL.createObjectURL(file);
    fileType = getFileType(file);
  } else {
    previewUrl = file.url;
  }

  const renderUnknownFile = (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        bgcolor: palette.grey[300],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}
    >
      <Typography variant='body/roboto/14' sx={{ color: palette.grey[600] }}>
        Неизвестный файл
      </Typography>
    </Box>
  );

  /**
   * Вывод файла
   * @param type Тип файла
   */
  const renderMediaFile = (type: 'img' | 'video') => (
    <Box
      component={type}
      src={previewUrl}
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        ...sx
      }}
    />
  );

  const renderContent = (
    <Stack
      sx={{
        width: 100,
        height: 100,
        flexShrink: 0,
        alignItems: 'center',
        position: 'relative',
        display: 'inline-flex',
        justifyContent: 'center',
        ...sx
      }}
      {...other}
    >
      {fileType === 'unknown' ? renderUnknownFile : renderMediaFile(fileType)}

      {onRemove && <RemoveButton onClick={onRemove} disabled={isDisabled} />}
    </Stack>
  );

  return renderContent;
};

/**
 * Получение типа файла для превью
 * @param file Файл
 */
const getFileType = (file: File): 'img' | 'video' | 'unknown' => {
  if (file.type.startsWith('image/')) {
    return 'img';
  } else if (file.type.startsWith('video/')) {
    return 'video';
  } else {
    return 'unknown';
  }
};
