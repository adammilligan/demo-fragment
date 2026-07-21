import React, { forwardRef } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import { Alert, IconButton, Typography, useTheme } from '@mui/material';
import { CustomContentProps, SnackbarKey } from 'notistack';

export interface IProps extends CustomContentProps {
  onClose: (id: SnackbarKey) => void;
  icon?: React.ReactNode;
  severity?: 'success' | 'error' | 'warning' | 'info';
  className?: string;
}

/**
 * Компонент для вывода уведомлений пользователю
 * @param root0 - пропсы notistack
 * @param root0.id - id
 * @param root0.message - сообщение
 * @param root0.onClose - ф-ия закрытия уведомления
 * @param root0.icon - опционально, новая иконка
 * @param root0.severity - опционально, тип MUI-Alert уведомления: 'success' | 'error' | 'warning' | 'info'
 * @param root0.className - опционально, классы для MUI-Alert уведомления
 */
export const CustomAlert = forwardRef<HTMLDivElement, IProps>(
  (
    {
      id,
      message,
      onClose,
      icon,
      severity = 'success',
      className = ''
    }: IProps,
    ref
  ) => {
    const theme = useTheme();

    return (
      <Alert
        severity={severity}
        icon={icon}
        ref={ref}
        action={
          <IconButton onClick={() => onClose(id)}>
            <CloseIcon sx={{ width: 20, height: 20 }} />
          </IconButton>
        }
        sx={{
          width: '100%',
          px: '16px',
          alignItems: 'center',
          '& .MuiAlert-action': { pt: 0 },
          [theme.breakpoints.down('sm')]: { width: '100%' },
          boxShadow:
            '0px 3px 5px -1px rgba(0, 0, 0, 0.1), 0px 6px 10px 0px rgba(0, 0, 0, 0.14)'
        }}
        className={className}
      >
        <Typography
          sx={{ wordWrap: 'break-word' }}
          fontSize={16}
          lineHeight={'20px'}
          fontWeight={500}
        >
          {message}
        </Typography>
      </Alert>
    );
  }
);
