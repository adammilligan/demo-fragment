import { ReactNode } from 'react';

import { Box, Button, Stack, Typography, useTheme } from '@mui/material';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';

import { formatPhoneNumber } from '@/shared/lib/phoneNumber';
import { useTimer } from '@/shared/lib/time';

import { ButtonWithLoader } from '../../button/WithLoader';
import { OtpInput } from './Input';

interface IProps<T extends FieldValues> {
  title: string;
  phone: string;
  control: Control<T>;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  isSubmitting: boolean;
  isFormValid: boolean;
  width?: string | number;
  beforeButtonSlotContent?: () => ReactNode;
  type?: 'dark' | 'white';
  theme?: 'primary' | 'secondary';
  textButton?: string;
  isSubmitHidden?: boolean;
}

const heightByTheme = {
  primary: 38,
  secondary: 50
};

/**
 * Поле ввода OTP с валидацией
 * @param root0 пропсы
 * @param root0.control - контроллер из react hook form
 * @param root0.type - тип
 * @param root0.theme - тема
 */
const OtpField = <T extends FieldValues>({
  control,
  type,
  theme
}: {
  control: Control<T>;
  type: 'dark' | 'white';
  theme: 'primary' | 'secondary';
}) => {
  const { palette } = useTheme();

  return (
    <Controller
      name={'otp' as Path<T>}
      control={control}
      rules={{ maxLength: 6, minLength: 6, required: true }}
      render={({ field, fieldState: { error } }) => (
        <Stack gap={4}>
          <OtpInput
            type={type}
            themeColor={theme}
            {...field}
            isHasError={!!error?.message}
          />
          {error && (
            <Typography
              variant='body/roboto/14'
              sx={{ color: palette.error.light, textAlign: 'center' }}
            >
              {error.message}
            </Typography>
          )}
        </Stack>
      )}
    />
  );
};

/**
 * Блок таймера/повторной отправки кода
 * @param root0 - параметры
 * @param root0.color - цвет
 */
const OtpResend = ({ color }: { color: string }) => {
  const { timeLeft, isDone: isTimerDone, reset } = useTimer();

  return (
    <Box height={24} display='flex' alignItems='center'>
      {isTimerDone ? (
        <Button variant='text' onClick={reset}>
          <Typography
            variant='subtitle1'
            sx={{ color, textDecoration: 'underline' }}
          >
            Запросить код еще раз
          </Typography>
        </Button>
      ) : (
        <Typography variant='body/roboto/14' sx={{ color }}>
          Если код не придет, можно получить новый через {timeLeft} сек
        </Typography>
      )}
    </Box>
  );
};

/**
 * Кнопка отправки формы
 * @param root0 - параметеры
 * @param root0.theme - темы
 * @param root0.isHidden - скрывать ли кнопку
 * @param root0.isSubmitting - событие при отправке
 * @param root0.isFormValid - валидна ли форма
 * @param root0.textButton - текст кнопки
 */
const OtpSubmit = ({
  theme,
  isHidden,
  isSubmitting,
  isFormValid,
  textButton
}: {
  theme: 'primary' | 'secondary';
  isHidden: boolean;
  isSubmitting: boolean;
  isFormValid: boolean;
  textButton: string;
}) => {
  if (isHidden) return null;

  return (
    <ButtonWithLoader
      color={theme}
      size='large'
      variant='contained'
      type='submit'
      isLoading={isSubmitting}
      disabled={!isFormValid}
      sx={{ height: heightByTheme[theme] }}
    >
      {textButton}
    </ButtonWithLoader>
  );
};

/**
 * Компонент верификации OTP
 * @param root0 - Пропсы компонента
 * @param root0.title - Заголовок компонента
 * @param root0.phone - Номер телефона для отображения
 * @param root0.control - Контроль формы
 * @param root0.onSubmit - Обработчик отправки формы
 * @param root0.isSubmitting - Состояние отправки формы
 * @param root0.isFormValid - Состояние валидации формы
 * @param root0.beforeButtonSlotContent - Слот контента в нижней части компонента перед кнопкой
 * @param root0.type - Основной цвет
 * @param root0.theme - Не стандартный цвет элементов
 * @param root0.width - Ширина главного контейнера
 * @param root0.textButton - Текс submit кнопки
 * @param root0.isSubmitHidden - Скрыть стандартную submit-кнопку
 */
export const Otp = <T extends FieldValues>({
  title,
  phone,
  control,
  onSubmit,
  isSubmitting,
  isFormValid,
  beforeButtonSlotContent,
  width = 500,
  type = 'white',
  theme = 'secondary',
  textButton = 'Далее',
  isSubmitHidden = false
}: IProps<T>) => {
  const { palette } = useTheme();

  const colorTheme = {
    white: palette.primary.contrastText,
    dark: palette.text.primary
  };

  return (
    <Stack
      width={width}
      gap={8}
      component='form'
      onSubmit={e => {
        e.preventDefault();
        onSubmit(e);
      }}
    >
      <Stack gap={4} alignItems='center'>
        <Typography variant='h7' sx={{ color: colorTheme[type] }}>
          {title}
        </Typography>

        <Typography variant='body/roboto/14' sx={{ color: colorTheme[type] }}>
          Отправили код на номер {!phone.includes('+') && '+'}
          {formatPhoneNumber(phone)}
        </Typography>

        <OtpField control={control} type={type} theme={theme} />

        <OtpResend color={colorTheme[type]} />
      </Stack>
      {beforeButtonSlotContent && beforeButtonSlotContent()}
      <OtpSubmit
        theme={theme}
        isHidden={isSubmitHidden}
        isSubmitting={isSubmitting}
        isFormValid={isFormValid}
        textButton={textButton}
      />
    </Stack>
  );
};
