import {
  alpha,
  FormHelperText,
  Stack,
  TextField,
  TextFieldProps,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Controller, useFormContext } from 'react-hook-form';

import Pen from '@/shared/ui/icons/Pen.svg';

interface IProps {
  fieldName: string;
  maxLength?: number;
  validate?: (value?: string) => boolean | string;
  isShowIcon?: boolean;
}

/**
 * Компонент текстового поля для формы.
 * @param props - Свойства компонента.
 * @param props.fieldName - название поля для формы
 * @param props.maxLength - максимальная длина символов
 * @param props.required - обязательно ли поле
 * @param props.validate - кастомная проверка валидации
 * @param props.isShowIcon - пропс для отображения иконки
 * @param props.disabled - пропс для отключения поля
 * @returns - Рендер компонента.
 */
export const FormTextField = ({
  fieldName,
  maxLength,
  required,
  validate,
  isShowIcon = true,
  disabled,
  ...otherProps
}: IProps & TextFieldProps) => {
  const { control } = useFormContext();
  const { palette } = useTheme();

  /**
   * Рендер хелпера текста
   * @param length - длина текста
   * @param isOverLimit - превышена ли максимальная длина
   */
  const renderHelperText = (length: number, isOverLimit: boolean) => {
    if (maxLength) {
      return (
        <Typography
          sx={{
            color: disabled
              ? alpha(palette.text.secondary, 0.38)
              : isOverLimit
                ? palette.error.main
                : length > 0
                  ? palette.success.main
                  : palette.text.secondary
          }}
          variant='body/roboto/12'
        >
          {length} / {maxLength}
        </Typography>
      );
    }
    return undefined;
  };

  return (
    <Controller
      name={fieldName}
      control={control}
      rules={{
        required: required ? 'Поле обязательно для заполнения' : undefined,
        validate
      }}
      render={({ field, fieldState }) => {
        // Нормализуем символы перевода строки для корректного подсчета
        const normalizedValue = field.value?.replace(/\r\n/g, '\n') || '';
        const length = normalizedValue.length;
        const isOverLimit = maxLength ? length > maxLength : false;
        const error = fieldState.error;
        const errorMessage = fieldState.error?.message;

        return (
          <Stack>
            <TextField
              {...field}
              onBlur={event => {
                // Триммим значение при потере фокуса
                const trimmedValue = event.target.value.trim();
                field.onChange(trimmedValue);
                field.onBlur();
              }}
              slotProps={{
                htmlInput: { maxLength },
                input: {
                  endAdornment: isShowIcon ? (
                    <Pen
                      color={
                        disabled ? palette.grey[400] : palette.action.active
                      }
                    />
                  ) : (
                    ''
                  )
                },
                inputLabel: {
                  shrink: true
                }
              }}
              error={!!error || isOverLimit}
              helperText={renderHelperText(length, isOverLimit)}
              required={required}
              disabled={disabled}
              {...otherProps}
            />
            {errorMessage && (
              <FormHelperText sx={{ color: palette.error.main }}>
                {errorMessage}
              </FormHelperText>
            )}
          </Stack>
        );
      }}
    />
  );
};
