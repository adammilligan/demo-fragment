import { useState } from 'react';

import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, OutlinedInput, Typography } from '@mui/material';
import { useFormContext } from 'react-hook-form';

import { outlinedOrangeSx } from './OutlinedStyles';
import { WithCustomTitle } from './WithCustomTitle';

/**
 * Инпут для ввода пароля
 */
export const TextFieldPassword = () => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const {
    register,
    formState: { isSubmitting, errors }
  } = useFormContext();

  const renderShowButton = (
    <IconButton onClick={() => setIsShowPassword(prev => !prev)}>
      {isShowPassword ? <VisibilityOff /> : <Visibility />}
    </IconButton>
  );

  return (
    <WithCustomTitle
      title='Пароль'
      color={errors.password ? 'error.main' : 'white'}
    >
      <OutlinedInput
        endAdornment={renderShowButton}
        type={isShowPassword ? 'text' : 'password'}
        disabled={isSubmitting}
        sx={outlinedOrangeSx}
        {...register('password', { required: true, minLength: 3 })}
      />
      {errors.password && (
        <Typography
          variant='body2'
          sx={{ color: 'error.main', ml: 3.5, marginTop: 1 }}
        >
          {errors.password.message?.toString()}
        </Typography>
      )}
    </WithCustomTitle>
  );
};
