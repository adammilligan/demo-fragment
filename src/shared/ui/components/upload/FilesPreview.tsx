import { Box, Button, Stack, SxProps } from '@mui/material';
import { Theme } from '@mui/material/styles';
import { DropzoneInputProps } from 'react-dropzone';

import { IBasePhoto } from '@/shared/types/project';

import { FileThumbnail } from './FileThumbnail';

type MultiFilePreviewProps = {
  files: (File | IBasePhoto)[];
  sx?: SxProps<Theme>;
  fileSx?: SxProps<Theme>;
  onRemove?: (file: File | IBasePhoto) => void;
  inputProps?: DropzoneInputProps;
  isDisabled?: boolean;
};

/**
 * Превью добавленных файлов
 * @param root0 Пропсы
 * @param root0.sx Стили
 * @param root0.onRemove Удаление файла
 * @param root0.isDisabled Запрещено ли удаление
 * @param root0.files Список файлов
 * @param root0.fileSx Стили файла
 * @param root0.inputProps Пропсы инпута для загрузки файлов
 */
export const FilesPreview = ({
  sx,
  fileSx,
  onRemove,
  isDisabled = false,
  inputProps,
  files = []
}: MultiFilePreviewProps) => {
  return (
    <Box
      component='ul'
      sx={{
        px: 0,
        pt: '10px',
        m: 0,
        gap: 6,
        display: 'flex',
        flexWrap: 'wrap',
        flexDirection: 'row',
        justifyContent: 'center',
        maxHeight: 234,
        overflow: 'auto',
        ...sx
      }}
    >
      {files.map(file => {
        const key = file instanceof File ? file.name : file.url;

        return (
          <Stack
            component='li'
            gap={4}
            key={key}
            sx={{ display: 'inline-flex' }}
          >
            <FileThumbnail
              file={file}
              sx={fileSx}
              onRemove={onRemove && (() => onRemove(file))}
              isDisabled={isDisabled}
            />
            {inputProps && (
              <Button variant='contained' size='large' component='label'>
                Выбрать другое фото
                <input {...inputProps} />
              </Button>
            )}
          </Stack>
        );
      })}
    </Box>
  );
};
