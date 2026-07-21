import { ReactNode } from 'react';

import { Box } from '@mui/material';

/**
 * Обрезает текст, отображая не более указанного количества строк и добавляя многоточие (...) в конце.
 * @param props - Свойства компонента.
 * @param props.maxLines - Максимальное количество строк
 * @param props.maxWidth - Максимальная ширина в пикселях
 * @param props.height - Максимальная высота в пикселях
 * @param props.lineHeight - Высота строки в единицах
 * @param props.children - Текст для обрезки
 * @returns JSX элемент с обрезанным текстом.
 */
const TruncatedText = ({
  maxLines = 3,
  maxWidth,
  height,
  lineHeight,
  children
}: {
  maxLines?: number;
  maxWidth?: number | string;
  height?: number;
  lineHeight?: number | string;
  children: ReactNode;
}) => {
  return (
    <Box
      sx={{
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: maxLines,
        wordWrap: 'break-word',
        overflowWrap: 'anywhere',
        height: height,
        maxWidth: maxWidth,
        lineHeight: lineHeight
      }}
    >
      {children}
    </Box>
  );
};

export default TruncatedText;
