import { ReactElement } from 'react';

import { alpha, Button, useTheme } from '@mui/material';

interface IStatusInfoButtonProps {
  color: 'success' | 'error' | 'info';
  text: string;
  endIcon?: ReactElement;
}

/**
 * Компонент кнопки статуса с общими свойствами
 * @param root0 - пропсы компонента
 * @param root0.color - цвет кнопки
 * @param root0.text - текст кнопки
 * @param root0.endIcon - иконка
 */
export const StatusInfoButton = ({
  color,
  text,
  endIcon
}: IStatusInfoButtonProps) => {
  const { palette } = useTheme();
  /**
   * Рендер основного компонента
   */
  const renderContent = () => (
    <Button
      variant='outlined'
      fullWidth
      disabled={true}
      sx={{
        background: 'white',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        '& .MuiButton-endIcon': {
          ml: 1
        },
        '&:disabled': {
          color: palette[color].main,
          borderColor: alpha(palette[color].main, 0.5)
        }
      }}
      color={color}
      size='large'
      endIcon={endIcon}
    >
      {text}
    </Button>
  );
  return renderContent();
};
