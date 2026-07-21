import { OutlinedInput, OutlinedInputProps, Typography } from '@mui/material';
import { useFormContext } from 'react-hook-form';
import { useHookFormMask } from 'use-mask-input';

import { outlinedBlueSx, outlinedOrangeSx } from '../textfield/OutlinedStyles';
import {
  TVariantsWithCustomTitle,
  WithCustomTitle
} from '../textfield/WithCustomTitle';

interface IProps {
  type?: 'dark' | 'white' | 'liteDark';
  border?: 'primary' | 'secondary';
  fieldName?: string;
  title?: string;
  variant?: TVariantsWithCustomTitle;
}

const colorTheme = {
  white: 'white',
  dark: 'text.primary',
  liteDark: 'text.secondary'
};

const borderColor = {
  primary: outlinedBlueSx,
  secondary: outlinedOrangeSx
};

/**
 * Инпут ввода телефона
 * @param root0 - Пропсы
 * @param root0.type - Основной цвет
 * @param root0.border - Цвет бордера
 * @param root0.fieldName - Название поля
 * @param root0.title - Заголовок
 * @param root0.variant - Вариант стиля
 */
export const FormPhone = ({
  type = 'white',
  border = 'secondary',
  fieldName = 'phone',
  variant = 'outside',
  title = 'Телефон*',
  ...rest
}: OutlinedInputProps & IProps) => {
  const {
    register,
    formState: { isSubmitting, errors }
  } = useFormContext();
  const registerWithMask = useHookFormMask(register);

  return (
    <WithCustomTitle
      title={title}
      color={errors[fieldName] ? 'error.main' : colorTheme[type]}
      variant={variant}
    >
      <OutlinedInput
        sx={borderColor[border]}
        disabled={isSubmitting}
        error={!!errors[fieldName]}
        placeholder='+7 (___) ___ - __ - __'
        {...registerWithMask(fieldName, ['+7 (999) 999 - 99 - 99'], {
          required: true,
          /**
           * Форматируем значение из маски в цифру
           * @param value Текущее значение
           */
          setValueAs: value => value.replace(/\D/g, ''),
          minLength: {
            value: 11,
            message: 'Необходимо указать телефон'
          }
        })}
        {...rest}
      />
      {errors[fieldName] && (
        <Typography
          variant='body2'
          sx={{ color: 'error.main', ml: 3.5, marginTop: 1 }}
        >
          {errors[fieldName].message?.toString()}
        </Typography>
      )}
    </WithCustomTitle>
  );
};
