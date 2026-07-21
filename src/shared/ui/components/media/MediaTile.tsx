import React from 'react';

import { alpha, Box, IconButton, useTheme } from '@mui/material';

import { TooltipDark } from '@/shared/ui/components/tooltip/Dark';

import PlayArrowFilled from '@/shared/ui/icons/PlayArrowFilled.svg';
import DeleteIcon from '@/shared/ui/icons/TrashBasket.svg';

import { TMediaType } from '@/shared/types/media';

interface IProps {
  previewUrl: string;
  mediaType: TMediaType;
  onClick: () => void;
  onDelete?: () => void;
  disabled?: boolean;
}

const MEDIA_CONFIG = {
  video: {
    deleteTooltip: 'Удалить видео',
    filter: 'brightness(70%)',
    cursor: 'default',
    showPlayButton: true
  },
  photo: {
    deleteTooltip: 'Удалить фото',
    filter: undefined,
    cursor: 'pointer',
    showPlayButton: false
  }
} as const;

/**
 * Компонент с плиткой файла (видео или фото)
 * @param root0 Пропсы
 * @param root0.previewUrl Урл картинки с превью
 * @param root0.mediaType Тип файла (видео или фото)
 * @param root0.onClick Колбэк при нажатии на плитку
 * @param root0.onDelete Колбэк при нажатии на кнопку удаления
 * @param root0.disabled Флаг блокировки действий с компонентом
 */
export const MediaTile = ({
  previewUrl,
  mediaType,
  onClick,
  onDelete,
  disabled
}: IProps) => {
  const { palette } = useTheme();
  const config = MEDIA_CONFIG[mediaType];

  /**
   * Открывание фото
   */
  const handleImageClick = () => {
    if (!disabled && mediaType === 'photo') {
      onClick();
    }
  };

  /**
   * Удаление медиафайла
   * @param e - событие
   */
  const handleDeleteClick = (e: React.MouseEvent) => {
    if (!disabled && onDelete) {
      e.stopPropagation();
      onDelete();
    }
  };

  return (
    <Box
      height={200}
      display='flex'
      alignItems='center'
      justifyContent='center'
      position='relative'
      sx={{
        '&:hover': {
          '& .delete-button': {
            opacity: disabled ? 0 : 1
          }
        }
      }}
    >
      <Box
        component='img'
        src={previewUrl}
        sx={{
          objectFit: 'cover',
          height: '100%',
          width: '100%',
          filter: config.filter,
          cursor: !disabled ? config.cursor : undefined,
          opacity: disabled ? 0.5 : 1
        }}
        onClick={handleImageClick}
      />
      {config.showPlayButton && (
        <IconButton
          onClick={!disabled ? onClick : undefined}
          disabled={disabled}
          sx={{ position: 'absolute', color: palette.common.white }}
        >
          <PlayArrowFilled />
        </IconButton>
      )}
      {onDelete && (
        <TooltipDark
          title={config.deleteTooltip}
          placement='top'
          arrow
          slotProps={{
            tooltip: { sx: { backgroundColor: 'red' } },
            arrow: { sx: { color: 'red' } }
          }}
        >
          <Box
            className='delete-button'
            sx={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              width: 48,
              height: 48,
              borderRadius: '50%',
              cursor: disabled ? 'not-allowed' : 'pointer',
              backgroundColor: alpha(palette.common.black, 0.5),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: 0,
              transition: 'opacity 0.2s',
              pointerEvents: disabled ? 'none' : 'auto'
            }}
            onClick={handleDeleteClick}
          >
            <DeleteIcon style={{ stroke: palette.error.main }} />
          </Box>
        </TooltipDark>
      )}
    </Box>
  );
};
