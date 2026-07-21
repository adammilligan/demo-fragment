import { useEffect, useRef, useState } from 'react';

import { Box, Typography, useTheme } from '@mui/material';

interface ITruncatedListProps {
  items: string[];
  widthReduction?: number;
  isMoreTextClickable?: boolean;
}

/**
 * Отображает список с ограничением по ширине, добавляя "еще N..." для лишних элементов.
 * @param root0 - пропсы
 * @param root0.items - элементы
 * @param root0.widthReduction - Значение на которое будет обрезана максимальная ширина контейнера
 * @param root0.isMoreTextClickable - Позволяет сделать кнопку "еще..." кликабельной
 */
const TruncatedList = ({
  items,
  widthReduction,
  isMoreTextClickable
}: ITruncatedListProps) => {
  const [displayItems, setDisplayItems] = useState<string[]>([]);
  const [remainingCount, setRemainingCount] = useState(0);
  const [isShowAll, setIsShowAll] = useState(false);

  const theme = useTheme();

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    /**
     * Обновить отображаемые элементы
     */
    const updateVisibleItems = () => {
      const container = containerRef.current;
      if (!container) return;

      const availableWidth = container.offsetWidth - (widthReduction || 0); // Ширина контейнера
      const context = document.createElement('canvas').getContext('2d');
      if (!context) return;

      // Установить шрифт для точного измерения
      const font = theme.typography['body/roboto/14'].fontFamily;
      const fontSize = theme.typography['body/roboto/14'].fontSize;
      context.font = `${fontSize} ${font}`;

      let currentWidth = 0;
      const visibleItems: string[] = [];
      let remaining = 0;

      items.forEach((item, index) => {
        const itemWidth = context.measureText(
          item + (index > 0 ? ', ' : '')
        ).width;

        if (currentWidth + itemWidth <= availableWidth) {
          visibleItems.push(item);
          currentWidth += itemWidth;
        } else {
          remaining = items.length - visibleItems.length;
        }
      });

      setDisplayItems(visibleItems);
      setRemainingCount(remaining);
    };

    // Вызываем функцию при монтировании
    updateVisibleItems();

    // Используем ResizeObserver для отслеживания изменения ширины контейнера
    const observer = new ResizeObserver(() => {
      updateVisibleItems();
    });

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, [items, theme]);

  return (
    <Box
      ref={containerRef}
      display='inline-block'
      alignItems='start'
      width='100%'
    >
      <Typography
        variant='body/roboto/14'
        color='grey.700'
        sx={{ display: 'inline' }}
      >
        {isShowAll ? items.join(', ') : displayItems.join(', ')}
        {remainingCount > 0 &&
          !isMoreTextClickable &&
          `, еще ${remainingCount}...`}
        {remainingCount > 0 && isMoreTextClickable && (
          <Typography
            variant='body/roboto/14'
            onClick={() => setIsShowAll(!isShowAll)}
            color='primary.main'
            sx={{ cursor: 'pointer' }}
          >
            {isShowAll ? ' скрыть' : `, еще ${remainingCount}...`}
          </Typography>
        )}
      </Typography>
    </Box>
  );
};

export default TruncatedList;
