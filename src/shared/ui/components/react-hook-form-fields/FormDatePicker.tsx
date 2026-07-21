import { Stack } from '@mui/material';
import { DatePicker, DatePickerProps } from '@mui/x-date-pickers';
import dayjs, { Dayjs } from 'dayjs';
import { Controller, useFormContext } from 'react-hook-form';

interface IProps {
  fieldName: string;
  required?: boolean;
  validate?: (value?: string) => boolean | string;
}

/**
 * Компонент выбора даты для формы.
 * @param props - Свойства компонента.
 * @param props.fieldName - название поля для формы
 * @param props.minDate - минимальная дата для выбора
 * @param props.required - является ли поле обязательным
 * @param props.validate - кастомная проверка валидации
 * @returns - Рендер компонента.
 */
export const FormDatePicker = ({
  fieldName,
  minDate,
  required = false,
  validate,
  ...otherProps
}: IProps & DatePickerProps<Dayjs>) => {
  const { control, setValue } = useFormContext();

  return (
    <Stack sx={{ width: '100%' }}>
      <Controller
        name={fieldName}
        control={control}
        rules={{
          required: required ? 'Необходимо выбрать дату' : undefined,
          validate
        }}
        render={({ field, fieldState }) => {
          const error = fieldState.error;
          const errorMessage = fieldState.error?.message;
          return (
            <DatePicker
              value={field.value ? dayjs(field.value) : null}
              onChange={newDate => {
                field.onChange(newDate ? newDate.format('YYYY-MM-DD') : '');
                setValue(
                  fieldName,
                  newDate ? newDate.format('YYYY-MM-DD') : ''
                );
              }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  InputLabelProps: { shrink: true },
                  sx: {
                    '& .MuiOutlinedInput-input': {
                      textTransform: 'lowercase'
                    }
                  },
                  error: !!error,
                  helperText: error
                    ? errorMessage || 'Недопустимое значение'
                    : null
                }
              }}
              minDate={minDate}
              {...otherProps}
            />
          );
        }}
      />
    </Stack>
  );
};
