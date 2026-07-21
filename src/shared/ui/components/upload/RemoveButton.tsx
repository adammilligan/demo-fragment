import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import {
  alpha,
  IconButton,
  IconButtonProps,
  SxProps,
  Theme,
  useTheme
} from '@mui/material';

interface IProps {
  onClick: () => void;
  additionalStyles?: SxProps<Theme>;
}

/**
 * Кнопка удаления выбранного файла
 * @param props Пропсы
 * @param props.onClick Колбэк при клике
 * @param props.additionalStyles Дополнительные стили
 */
export const RemoveButton = ({
  onClick,
  additionalStyles,
  ...otherProps
}: IconButtonProps & IProps) => {
  const { palette } = useTheme();

  return (
    <IconButton
      sx={{
        position: 'absolute',
        top: -10,
        right: -10,
        padding: '3px',
        backgroundColor: alpha(palette.error.light, 0.4),
        backdropFilter: 'blur(3px)', // Размытие заднего фона
        '&:hover': {
          backgroundColor: alpha(palette.error.dark, 0.5)
        },
        ...additionalStyles
      }}
      {...otherProps}
      onClick={onClick}
    >
      <CloseRoundedIcon
        sx={{ width: 24, height: 24, color: palette.primary.contrastText }}
      />
    </IconButton>
  );
};
