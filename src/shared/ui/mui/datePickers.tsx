import { type Components, type Theme } from '@mui/material/styles';

import Calendar from '../icons/Calendar.svg';

const MuiDatePicker: Components<Theme>['MuiDatePicker'] = {
  defaultProps: {
    slots: {
      /**
       * Кстомная иконка
       * @param root0 Пропсы
       * @param root0.ownerState Проп для исключения
       */
      openPickerIcon: ({ ownerState: _, ...restProps }) => {
        return <Calendar {...restProps} />;
      }
    }
  }
};

const MuiDateCalendar: Components<Theme>['MuiDateCalendar'] = {
  styleOverrides: {
    /**
     * Корневые стили кнопки
     * @param root0 Корневые пропсы
     * @param root0.theme Тема
     */
    root: ({ theme }) => ({
      boxShadow: theme.shadows[8]
    })
  }
};

export const datePickers = { MuiDatePicker, MuiDateCalendar };
