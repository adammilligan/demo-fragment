import { useCallback } from 'react';

import { uniqueBy } from 'remeda';

import { Upload } from '@/shared/ui/components/upload/Upload';

import { useCustomAlerts } from '@/shared/lib/alert';
import { getAvailableTypesForDropzone } from '@/shared/lib/files';

import { IBasePhoto } from '@/shared/types/project';

import { AVAILABLE_FORMATS, MegaByte } from '@/shared/constants';

interface IPropsWithBasePhoto {
  withBasePhotos: true;
  files: (File | IBasePhoto)[];
  setFiles: (files: (File | IBasePhoto)[]) => void;
  queryForDelete?: (file: IBasePhoto) => Promise<unknown>;
}

interface IPropsOnlyFile {
  withBasePhotos?: false;
  files: File[];
  setFiles: (files: File[]) => void;
  queryForDelete?: undefined;
}

interface ICommonProps {
  isShowPreview?: boolean;
  isSubmitting: boolean;
  isMultiple?: boolean;
  maxFiles?: number;
  isHiddenUpload?: boolean;
  isFullDescription?: boolean;
  fileType: 'image' | 'video';
  maxFileSize: number;
  additionalFiles?: File[];
  onRemoveAdditionalFile?: (file: File) => void;
}

type TUploadFilesProps = (IPropsWithBasePhoto | IPropsOnlyFile) & ICommonProps;

/**
 * Получение описания файлов
 * @param params - параметры для описания
 * @param params.fileType - тип файла
 * @param params.maxFileSize - максимальный размер файла
 * @param params.isMultiple - множественная загрузка
 * @param params.maxFiles - максимальное количество файлов
 * @param params.isFullDescription - полное описание
 * @returns описание файлов
 */
const getFileDescription = (params: {
  fileType: 'image' | 'video';
  maxFileSize: number;
  isMultiple: boolean;
  maxFiles: number;
  isFullDescription: boolean;
}) => {
  const { fileType, maxFileSize, isMultiple, maxFiles, isFullDescription } =
    params;
  const fileDescription = {
    image: {
      typeDescription: `Пожалуйста, загрузите файлы в формате .jpg или .png, размером не более ${maxFileSize} МБ`,
      countDescriptionText: `${isMultiple ? `Можно загрузить не более ${maxFiles} фотографий` : ''}`
    },
    video: {
      typeDescription: `Пожалуйста, загрузите файлы в формате .MKV, .MXF, .MP4, .AVI, .TS и .MOV,
       размером не более ${maxFileSize} МБ`,
      countDescriptionText: `${isMultiple ? `Можно загрузить не более ${maxFiles} видео` : ''}`
    }
  };

  return isFullDescription
    ? `${fileDescription[fileType].countDescriptionText} ${fileDescription[fileType].typeDescription}`
    : `${fileDescription[fileType].typeDescription}`;
};

/**
 * Общий компонент загрузки файлов
 * @param root0 - пропсы
 * @param root0.files - файлы
 * @param root0.setFiles - установка файлов
 * @param root0.isSubmitting - Отправляются ли сейчас данные
 * @param root0.isShowPreview - отображать ли превью
 * @param root0.isMultiple - Возможно ли загрузить несколько файлов
 * @param root0.maxFiles - максимальное кол-во файлов
 * @param root0.withBasePhotos - так же может корректно обрабатывать файлы с бекенда в виде url
 * @param root0.queryForDelete - запрос на сервер для подтверждение удаления
 * @param root0.isHiddenUpload - Скрывает поле загрузки файлов
 * @param root0.isFullDescription - показывать ли полную подсказку
 * @param root0.fileType - тип файла (image или video)
 * @param root0.maxFileSize - максимальный размер файла в МБ
 * @param root0.additionalFiles - дополнительные файлы
 * @param root0.onRemoveAdditionalFile - функция удаления дополнительного файла
 */
export const UploadFiles = ({
  files,
  setFiles,
  isShowPreview = true,
  isSubmitting,
  isMultiple = false,
  maxFiles = 1,
  withBasePhotos,
  queryForDelete,
  isHiddenUpload,
  isFullDescription = true,
  fileType,
  maxFileSize,
  additionalFiles = [],
  onRemoveAdditionalFile
}: TUploadFilesProps) => {
  const { showCustomAlert } = useCustomAlerts();

  /**
   * Проверка, является ли файл дополнительным
   * @param inputFile - файл для проверки
   */
  const isAdditionalFile = (inputFile?: File | IBasePhoto): boolean => {
    return !!(
      inputFile &&
      inputFile instanceof File &&
      additionalFiles.includes(inputFile) &&
      onRemoveAdditionalFile
    );
  };

  /**
   * Удаление обычного файла
   * @param inputFile - файл для удаления
   */
  const removeRegularFile = (inputFile?: File | IBasePhoto) => {
    if (!isMultiple) {
      setFiles([]);
      return;
    }

    /**
     * Удаление файла из списка
     */
    const deleteFile = () => {
      setFiles(
        files.filter(fileFiltered => fileFiltered !== inputFile) as File[]
      );
    };

    if (
      inputFile &&
      withBasePhotos &&
      !(inputFile instanceof File) &&
      queryForDelete
    ) {
      queryForDelete(inputFile).then(() => {
        deleteFile();
      });
    } else {
      deleteFile();
    }
  };

  /**
   * Обработка загрузки файлов
   * @param acceptedFiles - принятые файлы
   */
  const handleDropFile = useCallback(
    (acceptedFiles: File[]) => {
      if (!isMultiple) {
        setFiles([...acceptedFiles]);
        return;
      }

      const allFiles = uniqueBy([...files, ...acceptedFiles], obj =>
        obj instanceof File ? obj.name : obj.id
      );

      if (allFiles.length > maxFiles) {
        showCustomAlert(`Пожалуйста, загрузите не более ${maxFiles} файлов`, {
          severity: 'error'
        });
      } else {
        setFiles(allFiles as File[]);
      }
    },
    [files, isMultiple, maxFiles]
  );

  /**
   * Удаление файла
   * @param inputFile - Файл который удаляется
   */
  const handleRemoveFile = (inputFile?: File | IBasePhoto) => {
    // Проверяем, является ли файл дополнительным
    if (isAdditionalFile(inputFile)) {
      onRemoveAdditionalFile!(inputFile as File);
      return;
    }

    removeRegularFile(inputFile);
  };

  const description = getFileDescription({
    fileType,
    maxFileSize,
    isMultiple,
    maxFiles,
    isFullDescription
  });

  const acceptTypes =
    fileType === 'image'
      ? getAvailableTypesForDropzone(AVAILABLE_FORMATS.img, 'image')
      : getAvailableTypesForDropzone(AVAILABLE_FORMATS.video, 'video');

  return (
    <Upload
      isMultiple={isMultiple}
      description={description}
      isHiddenUpload={isHiddenUpload}
      value={files}
      onDrop={handleDropFile}
      onRemove={handleRemoveFile}
      maxFiles={maxFiles}
      isShowPreview={isShowPreview}
      disabled={isSubmitting}
      accept={acceptTypes}
      maxSize={maxFileSize * MegaByte}
    />
  );
};
