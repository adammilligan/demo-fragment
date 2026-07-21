import { ReactNode } from 'react';

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import 'dayjs/locale/ru';

import { LOCALES } from '@/shared/constants';

dayjs.locale(LOCALES.ru);
dayjs.extend(duration);

interface IProps {
  children: ReactNode;
}

/**
 * Провайдер для локализации и даты
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 */
export const LocalizationAndDate = ({ children }: IProps) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={LOCALES.ru}>
      {children}
    </LocalizationProvider>
  );
};
