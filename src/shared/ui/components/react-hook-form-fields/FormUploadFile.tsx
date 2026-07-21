import { Stack } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

import { UploadFiles } from '@/shared/ui/components/upload/UploadFiles';

import FormFieldWrapper from './FormFieldWrapper';

interface IProps {
  fieldName: string;
  required?: boolean;
  maxFiles?: number;
  isMultiple?: boolean;
  isShowPreview?: boolean;
  isHiddenUpload?: boolean;
  validate?: (value?: File[]) => boolean | string;
  fileType: 'image' | 'video';
  maxFileSize: number;
  additionalFiles?: File[];
  onRemoveAdditionalFile?: (file: File) => void;
}

/**
 * Общий компонент загрузки файлов для react-hook-form
 * @param props - пропсы компонента
 * @param props.fieldName - название поля для формы
 * @param props.required - обязательно ли поле
 * @param props.maxFiles - максимальное количество файлов
 * @param props.isMultiple - можно ли загружать несколько файлов
 * @param props.isShowPreview - показывать ли превью
 * @param props.isHiddenUpload - скрыть ли кнопку загрузки
 * @param props.validate - кастомная валидация
 * @param props.fileType - тип файла (image или video)
 * @param props.maxFileSize - максимальный размер файла в МБ
 * @param props.additionalFiles - дополнительные файлы для отображения
 * @param props.onRemoveAdditionalFile - функция удаления дополнительного файла
 */
export const FormUploadFile = ({
  fieldName,
  required = false,
  maxFiles = 1,
  isMultiple = false,
  isShowPreview = true,
  isHiddenUpload = false,
  validate,
  fileType,
  maxFileSize,
  additionalFiles = [],
  onRemoveAdditionalFile
}: IProps) => {
  const { control, formState } = useFormContext();
  const isSubmitting = formState.isSubmitting;

  return (
    <Stack>
      <Controller
        name={fieldName}
        control={control}
        rules={{
          required: required ? 'Поле обязательно для заполнения' : undefined,
          validate
        }}
        render={({ field, fieldState }) => {
          /**
           * Обертка для setFiles, которая фильтрует additionalFiles
           * @param newFiles - новые файлы
           */
          const handleSetFiles = (newFiles: File[]) => {
            // Фильтруем additionalFiles из нового списка файлов
            const filteredFiles = newFiles.filter(
              file => !additionalFiles.includes(file)
            );
            field.onChange(filteredFiles);
          };

          return (
            <FormFieldWrapper
              isRequired={required}
              isError={!!fieldState.error}
              errorMessage={fieldState.error?.message}
            >
              <UploadFiles
                files={[...(field.value || []), ...additionalFiles]}
                setFiles={handleSetFiles}
                isSubmitting={isSubmitting}
                isMultiple={isMultiple}
                maxFiles={maxFiles}
                isShowPreview={isShowPreview}
                isHiddenUpload={isHiddenUpload}
                isFullDescription={false}
                fileType={fileType}
                maxFileSize={maxFileSize}
                additionalFiles={additionalFiles}
                onRemoveAdditionalFile={onRemoveAdditionalFile}
              />
            </FormFieldWrapper>
          );
        }}
      />
    </Stack>
  );
};
