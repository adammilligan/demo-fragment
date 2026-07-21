import { forwardRef, ForwardRefRenderFunction } from 'react';

import { useTheme } from '@mui/material';
import { MuiOtpInput, MuiOtpInputProps } from 'mui-one-time-password-input';

interface IOtpInputProps extends Omit<MuiOtpInputProps, 'ref'> {
  isHasError: boolean;
  type?: 'dark' | 'white';
  themeColor?: 'primary' | 'secondary';
}

/**
 * Input OTP кода
 * @param root0 Пропсы
 * @param root0.sx Стили
 * @param root0.isHasError Есть ли ошибка
 * @param root0.type Основной цвет
 * @param root0.themeColor - Не стандартный цвет элементов
 * @param ref Ref для доступа к DOM-элементу компонента
 */
const OtpInputComponent: ForwardRefRenderFunction<
  HTMLDivElement,
  IOtpInputProps
> = (
  { sx, isHasError, type = 'white', themeColor = 'secondary', ...otherProps },
  ref
) => {
  const theme = useTheme();
  const { palette } = theme;

  const colorTheme = {
    white: palette.primary.contrastText,
    dark: palette.text.primary
  };

  const borderColorTheme = {
    white: palette.primary.contrastText,
    dark: palette.custom.border
  };

  return (
    <MuiOtpInput
      ref={ref}
      validateChar={char => /\d/.test(char)}
      sx={{
        '& > .MuiFormControl-root': {
          width: '48px',
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'transparent'
          },
          '& .MuiOutlinedInput-input': {
            border: '1px solid',
            borderColor: isHasError
              ? palette.error.light
              : borderColorTheme[type],
            borderRadius: theme.shape.borderL,
            color: colorTheme[type],
            fontSize: 34,
            fontFamily: 'Montserrat Variable',
            paddingX: '12px',
            paddingY: '4px',
            '&:focus': {
              outline: '1px solid',
              outlineColor: theme.palette[themeColor].main,
              borderColor: theme.palette[themeColor].main
            }
          },
          '& .MuiOutlinedInput-notchedOutline': {
            border: 'none'
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            border: 'none'
          },
          '&:Mui-focused .MuiOutlinedInput-notchedOutline': {
            border: 'none'
          },
          '& .MuiInputBase-input::placeholder': {
            color: colorTheme[type],
            opacity: 1
          },
          '& .MuiInputBase-input:focus::placeholder': {
            opacity: 0
          }
        },
        '& .MuiOtpInput-TextField-3': {
          marginRight: 8,
          '::after': {
            content: '""',
            width: '20px',
            height: '2px',
            backgroundColor: 'white',
            position: 'absolute',
            top: '50%',
            right: -32,
            transform: 'translateY(-50%)'
          }
        },
        ...sx
      }}
      autoFocus
      gap={3}
      length={6}
      TextFieldsProps={{
        placeholder: '-',
        inputProps: {
          inputMode: 'numeric',
          pattern: '[0-9]*'
        }
      }}
      {...otherProps}
    />
  );
};

export const OtpInput = forwardRef(OtpInputComponent);
