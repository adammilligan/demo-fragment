import { SxProps } from '@mui/material';
import Box from '@mui/material/Box';
import { alpha, Theme, useTheme } from '@mui/material/styles';
import { DropzoneOptions, useDropzone } from 'react-dropzone';

import { IBasePhoto } from '@/shared/types/project';

import { FilesPreview } from './FilesPreview';
import { UploadPlaceholder } from './Placeholder';

type TUploadProps = DropzoneOptions & {
  description: string;
  isMultiple: boolean;
  isShowPreview?: boolean;
  error?: boolean;
  sx?: SxProps<Theme>;
  value?: (File | IBasePhoto)[];
  onRemove?: (file: File | IBasePhoto) => void;
  isHiddenUpload?: boolean;
};

/**
 * Поле с возможность добавить файл с компьютера
 * @param root0 Пропсы
 * @param root0.description Описание
 * @param root0.sx Стили
 * @param root0.value Значение(добавленные файлы)
 * @param root0.error Ошибка добавления
 * @param root0.disabled Заблокировано ли поле
 * @param root0.onRemove Удалить добавленный файл
 * @param root0.isMultiple Возможно ли загрухить несколько файлов
 * @param root0.maxFiles Максимальное количество файлов
 * @param root0.isShowPreview Отображать ли превью
 * @param root0.isHiddenUpload - Скрывает поле загрузки файлов
 */
export const Upload = ({
  description,
  sx,
  value,
  error,
  isMultiple,
  isShowPreview = true,
  maxFiles,
  disabled,
  onRemove,
  isHiddenUpload,
  ...other
}: TUploadProps) => {
  const { palette, shape } = useTheme();
  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      multiple: isMultiple,
      disabled,
      ...other
    });

  const isArray = Array.isArray(value);

  const hasFiles = isArray && !!value.length;

  const hasError = isDragReject || !!error;

  const renderMultiPreview = hasFiles && (
    <FilesPreview files={value} onRemove={onRemove} isDisabled={disabled} />
  );

  const renderSinglePreview = hasFiles && isShowPreview && (
    <FilesPreview
      files={value}
      onRemove={onRemove}
      fileSx={{
        height: 174,
        width: 249,
        borderRadius: shape.borderL
      }}
      inputProps={getInputProps()}
      isDisabled={disabled}
    />
  );

  /**
   * Отрисовка дроп зоны с превью
   */
  const renderDropzoneWithPreview = () => (
    <>
      {!isHiddenUpload && (
        <Box
          {...getRootProps()}
          sx={{
            py: 6,
            px: 4,
            mb: 5,
            outline: 'none',
            borderRadius: 1,
            cursor: 'pointer',
            overflow: 'hidden',
            position: 'relative',
            border: `1px dashed ${alpha(palette.common.black, 0.12)}`,
            /**
             * Переходы
             * @param theme Тема
             */
            transition: theme =>
              theme.transitions.create(['opacity', 'padding']),
            '&:hover': { opacity: 0.72 },
            ...(isDragActive && { opacity: 0.72 }),
            ...(disabled && { opacity: 0.48, pointerEvents: 'none' }),
            ...(hasError && {
              borderColor: 'error.main',
              bgcolor: alpha(palette.error.light, 0.1)
            })
          }}
        >
          <input {...getInputProps()} />

          <UploadPlaceholder description={description} />
        </Box>
      )}
      {renderMultiPreview}
    </>
  );

  return (
    <Box sx={{ width: 1, position: 'relative', ...sx }}>
      {maxFiles === 1 && hasFiles
        ? renderSinglePreview
        : renderDropzoneWithPreview()}
    </Box>
  );
};
