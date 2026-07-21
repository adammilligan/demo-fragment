import dayjs from 'dayjs';

/**
 * Валидация даты срока приема заявок
 * Проверяет, что дата не в прошлом
 * @param value - значение даты для проверки
 * @returns true если валидно, строку с ошибкой если невалидно
 */
export const validateApplicationDeadlineDate = (
  value?: string
): boolean | string => {
  if (value) {
    const selectedDate = dayjs(value).startOf('day');
    const minDate = dayjs().startOf('day');

    if (minDate && selectedDate.isBefore(minDate)) {
      return 'Срок приема заявок не может быть в прошлом';
    }
  }
  return true;
};
