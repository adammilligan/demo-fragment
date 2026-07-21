import { SxProps, Theme } from '@mui/material';

/**
 * Стили для outlined инпута с оранжевой границей
 * @param theme Тема
 */
export const outlinedOrangeSx: SxProps<Theme> = theme => ({
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.secondary.dark
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.secondary.dark
  },
  '&.Mui-error .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.error.main,
    borderWidth: 2
  }
});

/**
 * Стили для outlined инпута с синей границей
 * @param theme Тема
 */
export const outlinedBlueSx: SxProps<Theme> = theme => ({
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main
  },
  '&.Mui-error .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.error.main,
    borderWidth: 2
  }
});
