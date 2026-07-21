import type { Components, Theme } from '@mui/material/styles';

const MuiInputBase: Components<Theme>['MuiInputBase'] = {
  styleOverrides: {
    /**
     * Корневые стили инпута
     * @param root0 Пропсы инпута
     * @param root0.theme Тема
     */
    root: ({ theme }) => ({
      fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
      borderRadius: theme.shape.borderL,
      backgroundColor: theme.palette.common.white
    })
  }
};

const MuiOutlinedInput: Components<Theme>['MuiOutlinedInput'] = {
  styleOverrides: {
    /**
     * Корневые стили ипута варианта outlined
     * @param root0 Пропсы инпута
     * @param root0.theme Тема
     */
    root: ({ theme }) => ({
      borderRadius: theme.shape.borderL,
      '& > fieldset > legend': {
        fontSize: `0.825rem`
      }
    }),
    /**
     * Стили placeholder
     * @param root0 Пропсы инпута
     * @param root0.theme Тема
     */
    input: ({ theme }) => ({
      '&::placeholder': {
        color: theme.palette.text.secondary,
        opacity: 1
      }
    })
  }
};

const MuiFilledInput: Components<Theme>['MuiFilledInput'] = {
  styleOverrides: {
    /**
     * Корневые стили ипута варианта filled
     * @param root0 Пропсы инпута
     * @param root0.theme Тема
     */
    root: ({ theme }) => ({
      borderRadius: 0,
      borderTopLeftRadius: theme.shape.borderL,
      borderTopRightRadius: theme.shape.borderL
    })
  }
};

export const textfield = {
  MuiInputBase,
  MuiOutlinedInput,
  MuiFilledInput
};
