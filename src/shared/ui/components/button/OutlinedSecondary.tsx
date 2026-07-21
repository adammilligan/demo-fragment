import {
  Button,
  ButtonProps,
  SxProps,
  Theme,
  Typography,
  useTheme
} from '@mui/material';

interface IProps {
  textSx?: SxProps<Theme>;
}

/**
 * Кнопка с градиентным бордером
 * @param root0 Пропсы
 * @param root0.textSx Стили текста
 * @param root0.children Дочерние элементы
 */
export const OutlinedSecondaryButton = ({
  textSx,
  children,
  ...otherProps
}: Omit<ButtonProps, 'color' | 'variant'> & IProps) => {
  const { palette } = useTheme();

  return (
    <Button color='secondary' variant='outlined' {...otherProps}>
      <Typography
        sx={{
          background: `linear-gradient(90deg, ${palette.secondary.dark},  ${palette.secondary.light})`,
          color: 'transparent',
          backgroundClip: 'text',
          ...textSx
        }}
      >
        {children}
      </Typography>
    </Button>
  );
};
