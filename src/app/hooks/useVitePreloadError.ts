import { useEffect } from 'react';

/**
 * Хук для обработки ошибок загрузки динамических модулей Vite
 * @description Перезагружает страницу при возникновении ошибки загрузки модуля
 */
export const useVitePreloadError = () => {
  useEffect(() => {
    /**
     * Перезагрузка страницы при ошибке загрузки модуля
     */
    const reloadPage = () => {
      window.location.reload();
    };

    if (import.meta.env.PROD) {
      window.addEventListener('vite:preloadError', reloadPage);
    }

    return () => {
      window.removeEventListener('vite:preloadError', reloadPage);
    };
  }, []);
};
