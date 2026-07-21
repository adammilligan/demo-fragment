import { Box, Stack, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { useFormContext } from 'react-hook-form';

import { useResetDatesEffect } from '@/shared/lib/useResetDatesEffect';

import { TooltipDark } from '../tooltip/Dark';
import { FormDatePicker } from './FormDatePicker';

interface IProps {
  startFieldName: string;
  endFieldName: string;
  isShowTooltip?: boolean;
  title: string;
  required?: boolean;
  zIndex?: number;
  startLabel?: string;
  endLabel?: string;
  tooltipTitle?: string;
}

/**
 * Компонент для выбора диапазона дат
 * @param props - Пропсы компонента
 * @param props.startFieldName - название поля для даты начала
 * @param props.endFieldName - название поля для даты окончания
 * @param props.title - заголовок блока
 * @param props.required - обязательные ли поля
 * @param props.zIndex - z-index для tooltip
 * @param props.startLabel - лейбл для поля начала
 * @param props.endLabel - лейбл для поля окончания
 * @param props.tooltipTitle - текст tooltip
 * @param props.isShowTooltip - показывать ли tooltip
 */
export const FormDateRangePicker = ({
  startFieldName,
  endFieldName,
  isShowTooltip = true,
  title,
  required = false,
  zIndex = 10,
  startLabel = 'с',
  endLabel = 'по',
  tooltipTitle = 'Дата окончания должна быть позже даты начала'
}: IProps) => {
  const { watch, setValue } = useFormContext();
  const startDate = watch(startFieldName);
  const endDate = watch(endFieldName);
  const currentData = dayjs();

  useResetDatesEffect({
    startDate,
    endDate,
    /**
     * Меняет значение последней дате
     * @param value - значение на которое меняет
     */
    setEndValue: value => setValue(endFieldName, value)
  });

  /**
   * Рендер поля даты окончания
   */
  const renderEndDatePicker = () => (
    <Box sx={{ width: '100%' }}>
      <FormDatePicker
        label={endLabel}
        fieldName={endFieldName}
        required={required}
        minDate={
          startDate && currentData.isBefore(dayjs(startDate))
            ? dayjs(startDate).add(1, 'day')
            : currentData
        }
      />
    </Box>
  );

  return (
    <Stack sx={{ gap: 4 }}>
      <Typography variant='subtitle2' fontWeight={500}>
        {title}
      </Typography>
      <Stack
        sx={{ flexDirection: { xs: 'column', sm: 'row' }, gap: 4 }}
        flexDirection='row'
      >
        <FormDatePicker
          label={startLabel}
          fieldName={startFieldName}
          required={required}
          minDate={currentData}
        />
        {isShowTooltip ? (
          <TooltipDark
            title={tooltipTitle}
            placement='top-end'
            slotProps={{
              popper: { style: { zIndex } }
            }}
          >
            {renderEndDatePicker()}
          </TooltipDark>
        ) : (
          renderEndDatePicker()
        )}
      </Stack>
    </Stack>
  );
};
