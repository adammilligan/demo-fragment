import { indigo } from '@mui/material/colors';
import type { Components, Theme } from '@mui/material/styles';

import { BASE_TRANSITION } from '../constants';

const MuiTabs: Components<Theme>['MuiTabs'] = {
  styleOverrides: {
    /**
     * Корневые стили табов
     */
    root: () => ({
      backgroundColor: '#EEF0FA',
      borderRadius: '10px',
      minHeight: '40px',
      '& .MuiTabs-indicator': {
        height: '100%',
        borderRadius: '10px',
        backgroundColor: indigo[800],
        transition: BASE_TRANSITION
      }
    })
  }
};

const MuiTab: Components<Theme>['MuiTab'] = {
  defaultProps: {
    disableRipple: true
  },
  styleOverrides: {
    /**
     * Корневые стили таба
     * @param root0 Пропсы таба
     * @param root0.theme Тема
     */
    root: ({ theme }) => ({
      textTransform: 'none',
      fontSize: '14px',
      fontWeight: 400,
      borderRadius: '10px',
      minHeight: '40px',
      zIndex: 1,
      color: theme.palette.primary.main,
      transition: BASE_TRANSITION,
      '&:hover': {
        backgroundColor: indigo[100]
      },
      '&.Mui-selected': {
        color: theme.palette.common.white,
        backgroundColor: 'transparent',
        transition: 'none'
      }
    })
  }
};

export const tab = {
  MuiTabs,
  MuiTab
};
