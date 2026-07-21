import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

import { LOCALES } from '@/shared/constants';

import 'dayjs/locale/ru';

/**
 * Инициализация dayjs
 */
export const initDayJs = () => {
  dayjs.locale(LOCALES.ru);
  dayjs.extend(duration);
};
