import { blueGrey } from '@mui/material/colors';
import type { Components, Theme } from '@mui/material/styles';

const MuiCard: Components<Theme>['MuiCard'] = {
  styleOverrides: {
    /**
     * Корневые стили карточки
     * @param props Пропсы
     * @param props.theme Тема
     */
    root: ({ theme }) => ({
      borderRadius: theme.shape.borderL,
      borderWidth: 1,
      borderColor: blueGrey[50],
      borderStyle: 'solid',
      boxShadow: theme.shadows[0],
      padding: '16px'
    })
  }
};

export const card = {
  MuiCard
};
