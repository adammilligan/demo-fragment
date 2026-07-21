import plural from 'plural-ru';

/**
 * Получение количества кастингов вместе со склонением
 * @param castingsCount - количество кастингов
 */
export const getCastingDeclension = (castingsCount: number) =>
  plural(castingsCount, '%d кастинг', '%d кастинга', '%d кастингов');

/**
 * Получение возраста вместе со склонением
 * @param age - возраст
 */
export const getAgeDeclension = (age: number) =>
  plural(age, '%d год', '%d года', '%d лет');

/**
 * Получение кол-ва отрывков вместе со склонением
 * @param excerptsCount - кол-во отрывков
 */
export const getExcerptsDeclension = (excerptsCount: number) =>
  plural(excerptsCount, '%d отрывка', '%d отрывков', '%d отрывков');

/**
 * Получение секунд вместе со склонением
 * @param seconds - секунды
 */
export const getSecondsDeclension = (seconds: number) =>
  plural(seconds, 'секунда', 'секунды', 'секунд');

/**
 * Получение названия сущностей в ед. и мн. числе
 * @param count - количество
 * @param singular - обычная форма
 * @param pluralForm - множественная
 */
export const getDeclension = (
  count: number,
  singular: string,
  pluralForm: string
) => {
  return plural(count > 0 ? count : 1, singular, pluralForm, pluralForm);
};
