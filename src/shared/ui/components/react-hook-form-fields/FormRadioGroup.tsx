import {
  FormControlLabel,
  Radio,
  RadioGroup,
  RadioGroupProps,
  Stack
} from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

import FormFieldWrapper from './FormFieldWrapper';

interface IProps {
  fieldName: string;
  options: { value: string; label: string }[];
  required?: boolean;
}

/**
 * Компонент группы радио кнопок для формы.
 * @param props - Свойства компонента.
 * @param props.fieldName - название поля для формы
 * @param props.options - опции радио кнопок
 * @param props.required -
 * @returns - Рендер компонента.
 */
export const FormRadioGroup = ({
  fieldName,
  options,
  required = false,
  ...otherProps
}: IProps & RadioGroupProps) => {
  const { control } = useFormContext();

  return (
    <Stack>
      <Controller
        name={fieldName}
        control={control}
        rules={required ? { required: 'Необходимо выбрать вариант' } : {}}
        render={({ field, fieldState }) => {
          const error = fieldState.error;
          const errorMessage = fieldState.error?.message;

          return (
            <FormFieldWrapper
              isRequired={required}
              isError={!!error}
              errorMessage={errorMessage}
            >
              <RadioGroup {...field} {...otherProps}>
                {options.map(option => (
                  <FormControlLabel
                    sx={{ ml: 0 }}
                    key={option.value}
                    value={option.value}
                    control={<Radio />}
                    label={option.label}
                  />
                ))}
              </RadioGroup>
            </FormFieldWrapper>
          );
        }}
      />
    </Stack>
  );
};
