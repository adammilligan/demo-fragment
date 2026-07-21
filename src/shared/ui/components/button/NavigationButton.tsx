import { IconButton, SxProps, Theme, useTheme } from '@mui/material';

import ArrowDropDown from '@/shared/ui/icons/ArrowDropDown.svg';

interface IProps {
  direction: 'left' | 'right';
  onClick: () => void;
  disabled?: boolean;
  sx?: SxProps<Theme>;
}

/**
 * Кнопка навигации в галерее
 * @param root0 Пропсы
 * @param root0.direction Направление кнопки
 * @param root0.onClick Обработчик клика
 * @param root0.disabled Флаг блокировки кнопки
 * @param root0.sx - дополнительные стили
 */
export const NavigationButton = ({
  direction,
  onClick,
  disabled,
  sx
}: IProps) => {
  const { palette } = useTheme();

  return (
    <IconButton
      sx={{ width: 48, height: 48, color: palette.common.white, ...sx }}
      onClick={onClick}
      disabled={disabled}
    >
      <ArrowDropDown
        style={{
          transform: `rotate(${direction === 'left' ? '90deg' : '-90deg'})`
        }}
      />
    </IconButton>
  );
};
