/**
 * Форматтер для Axios, чтобы массивы отправлялись в формате
 * parentKey[array][] (без индексов), как ожидают Rails.
 * @param data - данные
 * @param parentKey - префикс ключа (для вложенных объектов)
 */
export const formatFormData = <T extends Record<string, unknown>>(
  data: T,
  parentKey?: string
): FormData => {
  const formData = new FormData();

  for (const key in data) {
    const fullKey = parentKey ? `${parentKey}[${key}]` : key;
    const value = data[key];

    if (Array.isArray(value)) {
      // Если массив пустой, добавляем пустое значение
      if (value.length === 0) {
        formData.append(`${fullKey}[]`, '');
      } else {
        value.forEach(item => {
          // Проверяем сначала является ли элеммент файлом, а потом уже объектом
          if (item instanceof File) {
            formData.append(`${fullKey}[]`, item);
            // Рекурсивно обрабатываем элементы массива, если они объекты
          } else if (typeof item === 'object' && item !== null) {
            const nestedFormData = formatFormData(item, `${fullKey}[]`);
            for (const [name, nestedValue] of nestedFormData.entries()) {
              formData.append(name, nestedValue);
            }
          } else {
            formData.append(`${fullKey}[]`, item.toString());
          }
        });
      }
    } else if (value instanceof File) {
      formData.append(fullKey, value);
    } else if (typeof value === 'object' && value !== null) {
      // Рекурсивная обработка вложенных объектов с корректным формированием ключей
      const nestedFormData = formatFormData(
        value as Record<string, unknown>,
        fullKey
      );
      for (const [name, nestedValue] of nestedFormData.entries()) {
        formData.append(name, nestedValue);
      }
    } else {
      formData.append(fullKey, value as string);
    }
  }

  return formData;
};
