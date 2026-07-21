import { Typography } from '@mui/material';
import { Link } from 'react-router-dom';

import { ROUTES } from '@/shared/constants';
/**
 * Блок с ссылкой на регистрацию
 */
export const NoAccountLink = () => {
  return (
    <Link to={ROUTES.root}>
      <Typography color='primary.light' sx={{ textDecoration: 'underline' }}>
        Нет аккаунта? Зарегистрируйтесь
      </Typography>
    </Link>
  );
};
