import React from 'react';

import { closeSnackbar, enqueueSnackbar, SnackbarKey } from 'notistack';

export interface ICustomStylesNotistack {
  className?: string;
  icon?: React.ReactNode;
  severity?: 'success' | 'error' | 'warning' | 'info';
}

/**
 * Хук для вызова кастомных уведомлений notistack
 */
export const useCustomAlerts = () => {
  /**
   * Ф-ия вызывает уведомление
   * @param text - тест уведомления
   * @param styles - кастомные стили
   * @param autoHideDuration - время отображения уведомления в мс,
   * по умолчанию 5000, если null, то не закрывается автоматически
   */
  const showCustomAlert = (
    text: string,
    styles?: ICustomStylesNotistack,
    autoHideDuration?: number | null
  ) => {
    enqueueSnackbar(text, {
      autoHideDuration: autoHideDuration,
      variant: 'customAlert',
      /**
       * ф-ия закрытия notistack
       * @param id - id
       */
      onClose: id => closeSnackbar(id as unknown as SnackbarKey),
      SnackbarProps: {
        style: {
          display: 'flex',
          height: '48px',
          maxWidth: 'fit-content'
        }
      },
      ...({
        icon: styles?.icon,
        className: styles?.className,
        severity: styles?.severity
      } as Record<string, unknown>)
    });
  };

  return { showCustomAlert };
};
