import { listItemTextClasses } from '@mui/material';
import type { Components, Theme } from '@mui/material/styles';

const MuiMenu: Components<Theme>['MuiMenu'] = {
  styleOverrides: {
    /**
     * Корневые стили меню
     * @param props Пропсы
     * @param props.theme Тема
     */
    paper: ({ theme }) => ({
      borderRadius: theme.shape.borderL
    })
  }
};

const MuiMenuItem: Components<Theme>['MuiMenuItem'] = {
  styleOverrides: {
    root: {
      fontSize: 16,
      fontFamily: 'Roboto',
      [`& .${listItemTextClasses.primary}`]: {
        fontSize: 16,
        fontFamily: 'Roboto'
      }
    }
  }
};

export const menu = {
  MuiMenu,
  MuiMenuItem
};
