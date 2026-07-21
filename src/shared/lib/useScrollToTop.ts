import { useCallback } from 'react';

/**
 * TODO: Надо разобраться почему у нас не работает скролл в глобальном window,
 * сейчас на всех страницах, даже там где не используется Layout window.scrollY возвращает 0
 * скролл происходит всегда внутри контейнера, а не глобального window
 */

/**
 * Хук для плавной прокрутки к верху элемента с id 'scroll'
 * @returns функция для прокрутки
 */
export const useScrollToTop = () => {
  return useCallback(() => {
    const element = document.getElementById('scroll');
    if (element) {
      element.scrollTo({ behavior: 'smooth', top: 0 });
    }
  }, []);
};
