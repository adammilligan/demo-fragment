import { forwardRef, ReactNode } from 'react';

import {
  TextField as MUITextField,
  SxProps,
  TextFieldProps,
  TextFieldVariants,
  useTheme
} from '@mui/material';
import { Theme } from '@mui/material/styles';

import { passedSx } from '@/shared/lib/utils';

import { outlinedOrangeSx } from './OutlinedStyles';
import { WithCustomTitle } from './WithCustomTitle';

type TColorVariant = 'orange';
type TTextColorVariant = 'black' | 'white';

interface IProps {
  title?: string;
  error?: string | null;
  isShowLeftSymbols?: boolean;
  maxLength?: number;
  colorVariant?: TColorVariant;
  textColorVariant?: TTextColorVariant;
  inputSx?: SxProps<Theme>;
  endAdornment?: ReactNode;
}

type TextFieldPropsExt = {
  /**
   * The variant to use.
   * @default 'outlined'
   */
  variant?: TextFieldVariants;
} & Omit<TextFieldProps, 'variant' | 'error'>;

/**
 * Кастомный TextField на основе Material UI
 */
export const TextField = forwardRef<HTMLDivElement, TextFieldPropsExt & IProps>(
  (
    {
      error,
      title,
      value,
      isShowLeftSymbols = false,
      maxLength = 100,
      helperText,
      sx = [],
      colorVariant,
      textColorVariant = 'black',
      inputSx = [],
      endAdornment,
      ...otherProps
    },
    ref
  ) => {
    const isError = !!error;
    const textColor = useTextColor({ textColorVariant, isError });

    const symbolsLeftText = useLeftSymbols({
      isShow: isShowLeftSymbols,
      value,
      maxLength
    });

    const renderTextField = (
      <MUITextField
        error={isError}
        value={value}
        helperText={error || helperText || symbolsLeftText}
        slotProps={{
          htmlInput: { maxLength },
          input: {
            sx: getInputSx({ sx: inputSx, colorVariant }),
            endAdornment
          },
          formHelperText: {
            sx: {
              color: textColor
            }
          }
        }}
        sx={sx}
        {...otherProps}
        ref={ref}
      />
    );

    return title ? (
      <WithCustomTitle title={title} color={textColor}>
        {renderTextField}
      </WithCustomTitle>
    ) : (
      renderTextField
    );
  }
);

/**
 * Получение стилей инпута
 * @param root0 Пропсы
 * @param root0.sx Переданные стили
 * @param root0.colorVariant Вариант цвета
 */
export const getInputSx = ({
  sx,
  colorVariant
}: {
  sx: SxProps<Theme>;
  colorVariant?: TColorVariant;
}) => [colorVariant === 'orange' && outlinedOrangeSx, ...passedSx(sx)];

/**
 * Получение цвета текста
 * @param root0 Пропсы
 * @param root0.textColorVariant Вариант цвета
 * @param root0.isError Есть ли ошибка
 */
const useTextColor = ({
  textColorVariant,
  isError
}: {
  textColorVariant: TTextColorVariant;
  isError: boolean;
}) => {
  const { palette } = useTheme();
  const textColor = {
    black: palette.common.black,
    white: palette.common.white
  };

  return isError ? palette.error.main : textColor[textColorVariant];
};

interface IUseLeftSymbolsProps {
  isShow: boolean;
  maxLength: number;
  value: unknown;
}

/**
 * Хук для получения текста с оставшимися символами
 * @param root0 Пропсы
 * @param root0.isShow Показывать ли текст
 * @param root0.maxLength Максимальная длина текста
 * @param root0.value Значение инпута
 */
const useLeftSymbols = ({ isShow, maxLength, value }: IUseLeftSymbolsProps) => {
  if (!isShow) return;

  const symbolsTyped = (typeof value === 'string' && value?.length) || 0;
  const symbolsLeftText = `${symbolsTyped} / ${maxLength}`;

  return symbolsLeftText;
};
