import { Button, Typography, useTheme } from '@mui/material';
import { useFormContext } from 'react-hook-form';

import { TClassifierKey } from '@/shared/types/classifiers';

interface IProps {
  fieldKey: TClassifierKey | string;
  resetValue: number[] | number | null;
  onClear?: () => void;
}

/**
 * Кнопка очистки одного фильтра
 * @param root0 - пропсы
 * @param root0.fieldKey - ключ поля
 * @param root0.resetValue - значение до которого будет сбрасываться
 * @param root0.onClear - callback при очистке
 */
export const FiltersClearButton = ({
  fieldKey,
  resetValue,
  onClear
}: IProps) => {
  const { palette } = useTheme();

  const { reset, getValues } = useFormContext();

  /**
   * Очистка значения поля до дефолтного
   * @param event - Событие
   */
  const clearFieldValueToDefault = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
    const values = getValues();
    reset({ ...values, [fieldKey]: resetValue });
    onClear?.();
  };

  return (
    <Button size='large' onClick={clearFieldValueToDefault}>
      <Typography variant='body/roboto/14' color={palette.text.primary}>
        Очистить
      </Typography>
    </Button>
  );
};
