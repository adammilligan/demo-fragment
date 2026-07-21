import {
  alpha,
  CircularProgress,
  IconButton,
  SxProps,
  Theme,
  useTheme
} from '@mui/material';

import HeartIcon from '@/shared/ui/icons/Heart.svg';
import HeartIconEmpty from '@/shared/ui/icons/HeartEmpty.svg';

import { TooltipDark } from '../tooltip/Dark';

interface IProps {
  isBookmarked: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  isLoading: boolean;
  sx?: SxProps<Theme>;
}

/**
 * Компонент: кнопка сердце, для добавления и удаления из избранного
 * @param root0 - пропсы
 * @param root0.isBookmarked - в избранном или нет
 * @param root0.onClick - ф-я, которая срабатывает при клике на кнопку
 * @param root0.isLoading - загрузка
 * @param root0.sx - стили
 */
export const FavoriteHeartButton = ({
  isBookmarked,
  onClick,
  isLoading,
  sx
}: IProps) => {
  const { palette } = useTheme();

  const iconStyles = {
    borderRadius: '100%',
    background: alpha(palette.common.white, 0.3),
    boxShadow: '0px 0px 5px 0px rgba(0, 0, 0, 0.05)',
    backdropFilter: 'blur(10px)'
  };

  /**
   * Рендер иконки сердца
   */
  const renderIcon = () => {
    return isBookmarked ? (
      <HeartIcon style={iconStyles} />
    ) : (
      <HeartIconEmpty style={iconStyles} />
    );
  };
  return (
    <IconButton
      sx={{
        position: 'absolute',
        top: 0,
        right: 0,
        zIndex: 3,
        p: 3,
        color: isBookmarked ? 'error.main' : 'text.main',
        '&:hover svg': {
          filter: 'brightness(1.2)'
        },
        ...sx
      }}
      onClick={e => onClick(e)}
    >
      {isLoading ? (
        <CircularProgress size={40} />
      ) : (
        <TooltipDark
          title={
            isBookmarked ? 'Удалить из избранного' : 'Добавить в избранное'
          }
          arrow
          placement='top'
        >
          {renderIcon()}
        </TooltipDark>
      )}
    </IconButton>
  );
};
