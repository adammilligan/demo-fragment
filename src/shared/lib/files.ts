/**
 * Получение объекта достапных типов файлов для настройки компонента Dropzone
 * @param types Типы (.png, .jpg)
 * @param prefix Префикс типов (например image)
 */
export const getAvailableTypesForDropzone = (
  types: string[],
  prefix: string
) => {
  return types.reduce(
    (acc, curr) => ({ [`${prefix}/${curr}`]: [`.${curr}`], ...acc }),
    {}
  );
};

/**
 * Проверка я вляется ли массив из файлов - массивом из File или string
 * @param files Массив файлов
 */
export const isFileArray = (files: File[] | string[]): files is File[] => {
  return files.length > 0 && files[0] instanceof File;
};

/**
 * Преобразование blobUrl в File
 * @param blobUrl blobUrl
 * @param name Имя файла
 */
export const blobUrlToFile = async (
  blobUrl: string,
  name?: string
): Promise<File> => {
  const response = await fetch(blobUrl);
  const blob = await response.blob();
  const file = new File([blob], name || blobUrl.split('/')[-1], {
    type: blob.type
  });

  return file;
};

/**
 * Преобразования массива из blobUrl в массив из File
 * @param blobUrls blobUrls
 */
export const convertBlobUrlsToFiles = async (
  blobUrls: string[]
): Promise<File[]> => {
  const files = await Promise.all(
    blobUrls.map(async blobUrl => {
      return blobUrlToFile(blobUrl);
    })
  );

  return files;
};
