import { useEffect } from 'react';

import dayjs from 'dayjs';

interface IUseResetDatesEffectParams {
  startDate: string;
  endDate: string;
  setEndValue: (value: string) => void;
}

/**
 * Хук для валидации и сброса дат съемок
 * @param params - параметры хука
 * @param params.startDate - дата начала съемок
 * @param params.endDate - дата окончания съемок
 * @param params.setEndValue - функция установки значения последней даты
 */
export const useResetDatesEffect = ({
  startDate,
  endDate,
  setEndValue
}: IUseResetDatesEffectParams): void => {
  useEffect(() => {
    if (startDate && endDate) {
      const startDateDayjs = dayjs(startDate);
      const endDateDayjs = dayjs(endDate);
      if (
        startDateDayjs.isSame(endDateDayjs) ||
        startDateDayjs.isAfter(endDateDayjs)
      ) {
        setEndValue('');
      }
    }
  }, [startDate, endDate]);
};
