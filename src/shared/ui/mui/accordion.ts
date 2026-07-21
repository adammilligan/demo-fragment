import { blueGrey } from '@mui/material/colors';
import type { Components, Theme } from '@mui/material/styles';

const MuiAccordion: Components<Theme>['MuiAccordion'] = {
  styleOverrides: {
    /**
     * Корневые стили табов
     * @param root0 Пропсы
     * @param root0.theme Тема
     */
    root: ({ theme }) => ({
      borderRadius: theme.shape.borderL, // Скругленные углы
      borderWidth: 1,
      borderColor: blueGrey[50],
      borderStyle: 'solid',
      boxShadow: 'none',
      ':last-of-type': {
        borderRadius: theme.shape.borderL
      },
      ':first-of-type': {
        borderRadius: theme.shape.borderL
      },
      '&:before': {
        display: 'none' // Убираем линию перед элементом
      },
      '&.Mui-expanded': {
        margin: 0 // Убираем отступ при раскрытии
      }
    })
  }
};

const MuiAccordionSummary: Components<Theme>['MuiAccordionSummary'] = {
  styleOverrides: {
    /**
     * Корневые стили таба
     */
    root: () => ({
      padding: 24
    }),
    content: {
      margin: 0,
      '&.Mui-expanded': {
        margin: 0
      }
    }
  }
};

const MuiAccordionDetails: Components<Theme>['MuiAccordionDetails'] = {
  styleOverrides: {
    /**
     * Корневые стили таба
     */
    root: () => ({
      padding: '0 24px 24px'
    })
  }
};

export const accordion = {
  MuiAccordion,
  MuiAccordionSummary,
  MuiAccordionDetails
};
