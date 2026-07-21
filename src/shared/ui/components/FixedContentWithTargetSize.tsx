import { ReactNode, useEffect, useState } from 'react';

import { Box, Stack, SxProps, Theme } from '@mui/material';

interface IProps {
  children?: ReactNode;
  targetId: string;
  sxProps?: SxProps<Theme>;
}

/**
 * Отображает контент, зафиксированный (по умолчанию) внизу экрана, с шириной, соответствующей целевому элементу
 * @param root0 - пропсы
 * @param root0.targetId - ID элемента, ширину которого нужно сопоставить
 * @param root0.sxProps - sx св-ва
 * @param root0.children - дочерний элемент
 */
export const FixedContentWithTargetSize = ({
  targetId,
  sxProps,
  children
}: IProps) => {
  const [targetWidth, setTargetWidth] = useState<number | null>(null);

  useEffect(() => {
    // Находим DOM-элемент по id
    const target = document.getElementById(targetId);
    // Если элемент не найден (например, ещё не отрендерился), выходим из useEffect
    if (!target) return;

    // Создаём ResizeObserver — он будет вызываться каждый раз, когда размер target изменится
    const observer = new ResizeObserver(() => {
      // При каждом изменении размеров обновляем состояние ширины
      setTargetWidth(target.getBoundingClientRect().width);
    });

    // Начинаем отслеживать изменения размеров у целевого элемента
    observer.observe(target);
    // Устанавливаем начальную ширину сразу (до первого срабатывания observer-а)
    setTargetWidth(target.getBoundingClientRect().width);

    // Возвращаем функцию очистки — она вызовется при размонтировании компонента
    // или при повторном вызове useEffect (например, если targetId изменится)
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      sx={{
        position: 'fixed',
        zIndex: 10,
        left: 0,
        bottom: 16,
        width: '100%',
        pointerEvents: 'none',
        pl: 26,
        pr: 6,
        ...sxProps
      }}
    >
      <Stack>
        <Stack sx={{ maxWidth: '1312px', width: '100%', alignSelf: 'center' }}>
          <Stack
            sx={{ width: targetWidth, alignSelf: 'end', alignItems: 'center' }}
          >
            {children}
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
};
