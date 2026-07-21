import { Button, ButtonProps, CircularProgress } from '@mui/material';

interface IProps {
  isLoading?: boolean;
}

/**
 * Кнопка с возможностью отображения лоадера
 * @param root0 Пропсы
 * @param root0.isLoading Отображать ли лоадер
 * @param root0.disabled Заблокирована ли кноипка
 * @param root0.children Доченрние компоненты
 */
export const ButtonWithLoader = ({
  isLoading,
  disabled,
  children,
  ...otherProps
}: IProps & ButtonProps) => {
  return (
    <Button disabled={isLoading || disabled} {...otherProps}>
      {isLoading ? <CircularProgress size={16} /> : children}
    </Button>
  );
};
