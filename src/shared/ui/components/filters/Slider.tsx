import {
  Box,
  Divider,
  Slider,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
  useFormContext
} from 'react-hook-form';

import { Accordion } from '@/shared/ui/components/Accordion';

import { FiltersClearButton } from './ClearButton';
import { filterDividerStyles } from './styles';

type TConditionProps =
  | { accordionTitle: string; isAccordionExpanded?: never }
  | { title?: never; isAccordionExpanded?: boolean };

interface IProps {
  accordionTitle?: string;
  fieldKey: string;
  min: number;
  max: number;
  isLoading: boolean;
  step?: number;
  unit?: string;
  isRange?: boolean;
}

const optionsForNewValue = {
  shouldValidate: true
};

/**
 * Компонент слайдера с выбором диапазона или одного значения
 * @param root0 - пропсы
 * @param root0.accordionTitle - заголовок (опционально)
 * @param root0.fieldKey - ключ поля
 * @param root0.min - минимальное значение
 * @param root0.max - максимальное значение
 * @param root0.step - шаг
 * @param root0.unit - единица измерения
 * @param root0.isLoading - флаг загрузки данных
 * @param root0.isRange - использовать диапазон значений (true) или одно значение (false)
 * @param root0.isAccordionExpanded - развернут ли аккордион
 */
export const FiltersSlider = ({
  accordionTitle,
  fieldKey,
  min,
  max,
  isLoading,
  step = 1,
  unit = '',
  isRange = true,
  isAccordionExpanded = false
}: IProps & TConditionProps) => {
  const { control, setValue } = useFormContext();

  /**
   * Отрисовка двух полей ввода
   * @param field - поле ввода
   */
  const renderRangeInputs = (
    field: ControllerRenderProps<FieldValues, string>
  ) => (
    <Stack direction='row' spacing={2} alignItems='center'>
      <TextField
        disabled={isLoading}
        label='От'
        variant='outlined'
        size='small'
        type='text'
        value={field.value?.[0] ?? ''}
        onChange={e => {
          const inputValue = e.target.value;
          // Проверяем, что введены только цифры
          if (!/^\d*$/.test(inputValue)) return;

          setValue(
            fieldKey,
            [inputValue ? Number(inputValue) : 0, field.value?.[1] ?? max],
            optionsForNewValue
          );
        }}
        onBlur={e => {
          const inputValue = e.target.value;
          if (!inputValue) {
            setValue(
              fieldKey,
              [0, field.value?.[1] ?? max],
              optionsForNewValue
            );
            return;
          }

          const val = Math.min(
            Math.max(Number(inputValue), min),
            field.value?.[1] ?? max
          );
          setValue(
            fieldKey,
            [val, field.value?.[1] ?? max],
            optionsForNewValue
          );
        }}
        slotProps={{
          htmlInput: {
            inputMode: 'numeric'
          },
          input: {
            endAdornment: unit ? <Typography>{unit}</Typography> : null
          }
        }}
      />
      <TextField
        disabled={isLoading}
        label='До'
        variant='outlined'
        size='small'
        type='text'
        value={field.value?.[1] ?? ''}
        onChange={e => {
          const inputValue = e.target.value;
          // Проверяем, что введены только цифры
          if (!/^\d*$/.test(inputValue)) return;

          setValue(
            fieldKey,
            [field.value?.[0] ?? min, inputValue ? Number(inputValue) : 0],
            optionsForNewValue
          );
        }}
        onBlur={e => {
          const inputValue = e.target.value;
          if (!inputValue) {
            setValue(
              fieldKey,
              [field.value?.[0] ?? min, 0],
              optionsForNewValue
            );
            return;
          }

          const val = Math.max(
            Math.min(Number(inputValue), max),
            field.value?.[0] ?? min
          );
          setValue(
            fieldKey,
            [field.value?.[0] ?? min, val],
            optionsForNewValue
          );
        }}
        slotProps={{
          htmlInput: {
            inputMode: 'numeric'
          },
          input: {
            endAdornment: unit ? <Typography>{unit}</Typography> : null
          }
        }}
      />
    </Stack>
  );

  /**
   * Отрисовка одного поля ввода
   * @param field - поле ввода
   */
  const renderSingleInput = (
    field: ControllerRenderProps<FieldValues, string>
  ) => (
    <Stack sx={{ width: '50%' }}>
      <TextField
        disabled={isLoading}
        variant='outlined'
        size='small'
        type='number'
        value={field.value ?? ''}
        onChange={e => {
          const val = Math.min(Math.max(Number(e.target.value), min), max);
          setValue(fieldKey, val, optionsForNewValue);
        }}
        slotProps={{
          input: {
            endAdornment: unit ? <Typography>{unit}</Typography> : null
          }
        }}
      />
    </Stack>
  );

  /**
   * Отрисовка слайдера
   */
  const renderSlider = () => (
    <Controller
      name={fieldKey}
      control={control}
      render={({ field }) => (
        <Stack gap={4}>
          {isRange ? renderRangeInputs(field) : renderSingleInput(field)}
          <Slider
            {...field}
            disabled={isLoading}
            value={isRange ? field.value || [min, max] : field.value || min}
            onChange={(_, value) => field.onChange(value)}
            valueLabelDisplay='auto'
            min={min}
            max={max}
            step={step}
          />
        </Stack>
      )}
    />
  );

  return (
    <>
      {accordionTitle ? (
        <Accordion
          isAccordionExpanded={isAccordionExpanded}
          styleVariant='contained'
          rightSlot={() => (
            <FiltersClearButton
              resetValue={isRange ? [min, max] : min}
              fieldKey={fieldKey}
            />
          )}
          title={accordionTitle}
        >
          {renderSlider()}
        </Accordion>
      ) : (
        <Box>{renderSlider()}</Box>
      )}
      {accordionTitle && <Divider variant='middle' sx={filterDividerStyles} />}
    </>
  );
};
