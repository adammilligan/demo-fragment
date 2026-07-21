import {
  Dialog,
  DialogContent,
  DialogProps,
  IconButton,
  SxProps,
  useTheme
} from '@mui/material';

import CloseIcon from '@/shared/ui/icons/Close.svg';

interface IProps {
  onClose: () => void;
  dialogContentSx?: SxProps;
}

/**
 * Базовое модальное окно
 * @param root0 Пропсы
 * @param root0.onClose - Колбэк вызываемый при закрытии модалки
 * @param root0.children - Контент модалки
 * @param root0.dialogContentSx - Стили для контента модалки
 * @param root0.open - Открыта ли модалка
 */
export const ModalBase = ({
  onClose,
  open,
  children,
  dialogContentSx,
  ...otherProps
}: IProps & DialogProps) => {
  const { shape } = useTheme();

  if (!open) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            borderRadius: shape.borderL,
            maxWidth: '100% !important',
            boxShadow: 'none'
          }
        }
      }}
      onClick={e => {
        e.stopPropagation(); // без этого клик внутри модалки будет триггерить клики компонента, в котором находится модалка
      }}
      {...otherProps}
    >
      <DialogContent
        sx={{
          py: 6,
          px: 8,
          width: { sm: 500 },
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'column',
          gap: 6,
          ...dialogContentSx
        }}
      >
        {children}

        <IconButton
          sx={{ position: 'absolute', top: 24, right: 32, padding: '5px' }}
          onClick={onClose}
        >
          <CloseIcon width={24} height={24} />
        </IconButton>
      </DialogContent>
    </Dialog>
  );
};
