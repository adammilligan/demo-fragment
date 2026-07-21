import { ReactNode } from 'react';

import {
  DialogActions,
  DialogContentText,
  DialogTitle,
  Stack,
  useTheme
} from '@mui/material';

import Alert from '@/shared/ui/icons/Alert.svg';

import { ModalBase } from './Base';

interface IProps {
  onClose: () => void;
  isOpen: boolean;
  title?: string;
  description?: string;
  content?: () => ReactNode;
  actions: () => ReactNode;
}

/**
 * Модальное окно с предупреждением
 * @param root0 Пропсы
 * @param root0.onClose - Колбэк вызываемый при закрытии модалки
 * @param root0.isOpen - Открыта ли модалка
 * @param root0.title - Заголовок
 * @param root0.description - Описание
 * @param root0.content - слот контент
 * @param root0.actions - слот действий
 */
export const ModalAlert = ({
  onClose,
  isOpen,
  title,
  description,
  content,
  actions
}: IProps) => {
  const { palette } = useTheme();

  if (!isOpen) {
    return null;
  }

  return (
    <ModalBase onClose={onClose} open={isOpen}>
      <Stack
        sx={{
          alignItems: 'center',
          width: '100%',
          gap: 6
        }}
      >
        <Alert />
        <Stack sx={{ width: '100%', gap: 4 }}>
          {title && (
            <DialogTitle
              textAlign='center'
              variant='h6'
              lineHeight='22px'
              sx={{ p: 0 }}
            >
              {title}
            </DialogTitle>
          )}
          {description && (
            <DialogContentText
              textAlign='center'
              color={palette.text.primary}
              variant='body/roboto/14'
              sx={{ p: 0 }}
            >
              {description}
            </DialogContentText>
          )}
        </Stack>
        {content && content()}
        {actions && (
          <DialogActions
            sx={{ gap: 4, p: 0, flexDirection: { xs: 'column', sm: 'row' } }}
          >
            {actions()}
          </DialogActions>
        )}
      </Stack>
    </ModalBase>
  );
};
