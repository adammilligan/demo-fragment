import { ICasting } from '@/entities/castings';

/**
 * Возвращает текст для заблокированной карточки кастинга
 * @param casting - данные кастинга
 * @returns текст для отображения в заблокированной карточке
 */
export const getDisabledText = (casting: ICasting) => {
  if (casting.deleted) {
    return 'Кастинг удален';
  } else if (casting.status.id === 'complete') {
    return 'Кастинг завершен';
  }
};
