import { Box, TextField, TextFieldProps, useTheme } from '@mui/material';

/**
 * Компонент для autocomplete текстового поля
 * @param params Пропсы
 */
export const AutocompleteTextField = ({ ...params }: TextFieldProps) => {
  const { shape, palette } = useTheme();
  return (
    <Box
      sx={{
        position: 'relative',
        borderRadius: shape.borderL,
        padding: '2px',
        background: `linear-gradient(135deg, ${palette.secondary.dark}, ${palette.secondary.light})`,
        display: 'inline-block',
        width: '100%'
      }}
    >
      <TextField
        {...params}
        sx={{
          width: '100%',
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'white',
            borderRadius: `calc(${shape.borderL} - 2px)`,
            '& fieldset': {
              border: 'none'
            },
            '&:hover fieldset': {
              border: 'none'
            },
            '&.Mui-focused fieldset': {
              border: 'none'
            }
          }
        }}
      />
    </Box>
  );
};
