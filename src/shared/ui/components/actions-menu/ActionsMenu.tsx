import React, { MouseEvent, ReactNode, useState } from 'react';

import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  PopoverOrigin,
  SxProps,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

import CopyIcon from '@/shared/ui/icons/Copy.svg';
import PenIcon from '@/shared/ui/icons/Pen.svg';
import ShareIcon from '@/shared/ui/icons/Share.svg';
import Stop from '@/shared/ui/icons/Stop.svg';
import TrashBasketIcon from '@/shared/ui/icons/TrashBasket.svg';

interface IProps {
  editLink?: string;
  onCopy?: () => void;
  onComplete?: () => void;
  onResume?: () => void;
  onShare?: () => void;
  onDelete?: () => void;
  onChange?: () => void;
  otherOptions?: {
    icon: ReactNode;
    text: string;
    onClick: () => void;
  }[];
  menuIcon?: React.ReactNode;
  menuPosition: 'top' | 'bottom';
}

/**
 * Получаем стили выпадающего меню, в зависимости от позиции
 * @param position - позиционировение
 */
const getMenuPositionStyle = (
  position: 'top' | 'bottom'
): {
  boxStyle: React.CSSProperties;
  menuStyle: {
    anchorOrigin: PopoverOrigin;
    transformOrigin: PopoverOrigin;
  };
} => {
  return position === 'top'
    ? {
        boxStyle: {
          top: '0',
          right: '0'
        },
        menuStyle: {
          anchorOrigin: {
            vertical: 'bottom',
            horizontal: 'left'
          },
          transformOrigin: {
            vertical: 'top',
            horizontal: 'right'
          }
        }
      }
    : {
        boxStyle: {
          bottom: '0',
          right: '0'
        },
        menuStyle: {
          anchorOrigin: {
            vertical: 'top',
            horizontal: 'right'
          },
          transformOrigin: {
            vertical: 'bottom',
            horizontal: 'right'
          }
        }
      };
};

/**
 * Получаем стили для меню
 * @param shape - радиус границ из темы
 */
const getMenuWrapperStyles = (shape: Theme['shape']): SxProps<Theme> => {
  return {
    '& .MuiPaper-root': {
      borderRadius: shape.borderL,
      width: '225px',
      marginTop: '28px',
      marginLeft: '29px'
    },
    '& .MuiMenu-list': {
      '& .MuiMenuItem-root': {
        '&:hover': {
          backgroundColor: 'rgba(0, 0, 0, 0.04)'
        }
      },
      '& .MuiMenuItem-root:first-of-type': {
        '&:hover': {
          borderTopLeftRadius: shape.borderL,
          borderTopRightRadius: shape.borderL
        }
      },
      '& .MuiMenuItem-root:last-of-type': {
        '&:hover': {
          borderBottomLeftRadius: shape.borderL,
          borderBottomRightRadius: shape.borderL
        }
      }
    }
  };
};

/**
 * Меню с логикой раскрывания списка и закрывания
 * @param props - пропсы
 * @param props.editLink - ссылка на редактирование
 * @param props.onChange - действие при изменении
 * @param props.onDelete - действие при удалении
 * @param props.menuIcon - Иконка для вызова меню
 * @param props.menuPosition - позиция меню
 * @param props.otherOptions - дополнительные действия
 * @param props.onComplete - действие для завершения
 * @param props.onCopy - действие для копирования
 * @param props.onResume - действие для возобновления
 * @param props.onShare - действие для поделиться
 */
export const ActionsMenu = ({
  editLink,
  onComplete,
  onResume,
  onShare,
  onChange,
  onDelete,
  otherOptions,
  menuIcon,
  menuPosition,
  onCopy
}: IProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isOpen = !!anchorEl;

  const { shape, palette } = useTheme();
  const navigate = useNavigate();

  const { boxStyle, menuStyle } = getMenuPositionStyle(menuPosition);

  const otherOptionsWithBaseHandler = otherOptions?.map(option => ({
    ...option,
    /**
     * Хэндлер для выполнения действия с вызовом обработчика и закрытием меню
     * @param e - событие
     */
    onClick: (e: MouseEvent<HTMLLIElement>) => baseHandler(e, option.onClick)
  }));

  /**
   * хэндлер для открывания/закрытия меню
   * @param event - событие
   */
  const actionButtonHandler = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    if (isOpen) {
      handleClose();
    } else {
      setAnchorEl(event.currentTarget);
    }
  };

  /**
   * хэндлер для закрытия меню
   */
  const handleClose = () => {
    setAnchorEl(null);
  };

  /**
   * Базовый хэндлер для действий с вызовом обработчика и закрытием меню
   * @param e - событие
   * @param handler - функция для выполнения
   */
  const baseHandler = (e: MouseEvent<HTMLLIElement>, handler?: () => void) => {
    e.preventDefault();
    if (handler) handler();
    handleClose();
  };

  /**
   * Генерирует массив действий для меню
   */
  const getActions = () => [
    ...(onComplete
      ? [
          {
            icon: <Stop />,
            text: 'Завершить',
            /**
             * Хэндлер для завершения кастинга
             * @param event - событие
             */
            onClick: (event: MouseEvent<HTMLLIElement>) =>
              baseHandler(event, onComplete)
          }
        ]
      : []),
    ...(onResume
      ? [
          {
            icon: <Stop />,
            text: 'Возобновить',
            /**
             * Хэндлер для возобновления
             * @param event - событие
             */
            onClick: (event: MouseEvent<HTMLLIElement>) =>
              baseHandler(event, onResume)
          }
        ]
      : []),
    ...(editLink
      ? [
          {
            icon: <PenIcon color={palette.action.active} />,
            text: 'Редактировать',
            /**
             * Хэндлер для перехода к редактированию
             * @param event - событие
             */
            onClick: (event: MouseEvent<HTMLLIElement>) =>
              baseHandler(event, () => navigate(editLink!))
          }
        ]
      : []),
    ...(onCopy
      ? [
          {
            icon: <CopyIcon color={palette.action.active} />,
            text: 'Создать копию',
            /**
             * Хэндлер для перехода к редактированию
             * @param event - событие
             */
            onClick: (event: MouseEvent<HTMLLIElement>) =>
              baseHandler(event, onCopy)
          }
        ]
      : []),
    ...(onChange
      ? [
          {
            icon: <PenIcon color={palette.action.active} />,
            text: 'Заменить',
            /**
             * Хэндлер для действия onChange
             * @param event - событие
             */
            onClick: (event: MouseEvent<HTMLLIElement>) =>
              baseHandler(event, onChange)
          }
        ]
      : []),
    ...(onDelete
      ? [
          {
            icon: <TrashBasketIcon color={palette.action.active} />,
            text: 'Удалить',
            /**
             * Хэндлер для действия onDelete
             * @param event - событие
             */
            onClick: (event: MouseEvent<HTMLLIElement>) =>
              baseHandler(event, onDelete)
          }
        ]
      : []),
    ...(onShare
      ? [
          {
            icon: <ShareIcon />,
            text: 'Поделиться',
            /**
             * Хэндлер для действия поделиться
             * @param event - событие
             */
            onClick: (event: MouseEvent<HTMLLIElement>) =>
              baseHandler(event, onShare)
          }
        ]
      : []),
    ...(otherOptionsWithBaseHandler || [])
  ];

  return (
    <Box
      onClick={e => e.stopPropagation()}
      style={{
        position: 'absolute',
        ...boxStyle
      }}
    >
      <IconButton
        aria-label='more'
        id='long-button'
        aria-controls={isOpen ? 'long-menu' : undefined}
        aria-expanded={isOpen ? 'true' : undefined}
        aria-haspopup='true'
        onClick={actionButtonHandler}
        sx={{
          top: -4,
          height: '30px',
          width: '30px',
          position: 'relative'
        }}
      >
        {menuIcon || <MoreVertIcon fontSize='small' />}
      </IconButton>
      {getActions().length > 0 && (
        <Menu
          id='long-menu'
          anchorEl={anchorEl}
          open={isOpen}
          onClose={handleClose}
          anchorOrigin={menuStyle.anchorOrigin}
          transformOrigin={menuStyle.transformOrigin}
          sx={getMenuWrapperStyles(shape)}
        >
          {getActions().map(action => (
            <MenuItem
              sx={{ gap: 2.5 }}
              key={action.text}
              onClick={action.onClick}
            >
              {action.icon}
              <Typography lineHeight='30px' variant='body/roboto/16'>
                {action.text}
              </Typography>
            </MenuItem>
          ))}
        </Menu>
      )}
    </Box>
  );
};
