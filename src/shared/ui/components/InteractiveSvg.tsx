import { ComponentType, SVGProps } from 'react';

import Box from '@mui/material/Box';

interface IInteractiveSvgProps {
  defaultColor: string;
  hoverColor: string;
  SVGComponent: ComponentType<SVGProps<SVGSVGElement>>;
}

/**
 * Компонент для отображения SVG с изменяемым цветом при наведении
 * @param props - Пропсы компонента
 * @param props.defaultColor - цвет без наведения
 * @param props.hoverColor - цвет по наведению
 * @param props.SVGComponent - иконка
 */
export const InteractiveSvg = ({
  defaultColor,
  hoverColor,
  SVGComponent
}: IInteractiveSvgProps) => {
  return (
    <Box
      sx={{
        color: defaultColor,
        transition: 'color 0.3s ease',
        '&:hover': {
          color: hoverColor
        }
      }}
    >
      <SVGComponent />
    </Box>
  );
};
