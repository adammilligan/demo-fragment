import { ReactNode } from 'react';

import { Box, Button, Card, Stack } from '@mui/material';
import { grey } from '@mui/material/colors';

interface IProps {
  children?: ReactNode;
  onChangeClick?: () => void;
  onDeleteClick?: () => void;
  isDisabled?: boolean;
}

/**
 * Какрточка с возможностью редактирования элемента
 * @param root0 Пропсы
 * @param root0.children Доченрие элементы
 * @param root0.onChangeClick Колбэк при клике на Изменить
 * @param root0.onDeleteClick Колбэк при клике на Удалить
 * @param root0.isDisabled Задизейблина ли форма
 */
export const EditableItemCard = ({
  children,
  onChangeClick,
  onDeleteClick,
  isDisabled = false
}: IProps) => {
  return (
    <Card sx={{ backgroundColor: grey[50] }}>
      <Stack
        flexDirection='row'
        alignItems='flex-start'
        justifyContent='space-between'
      >
        <Box flex={1}>{children}</Box>

        {onChangeClick && onDeleteClick && (
          <Stack gap={2}>
            <Button
              variant='contained'
              onClick={onChangeClick}
              disabled={isDisabled}
            >
              Изменить
            </Button>

            <Button color='error' onClick={onDeleteClick} disabled={isDisabled}>
              Удалить
            </Button>
          </Stack>
        )}
      </Stack>
    </Card>
  );
};
