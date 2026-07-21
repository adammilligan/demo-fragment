import { Button, Stack, Typography, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';

import { StaticLogo } from '@/shared/ui/components/static-logo/StaticLogo';

import ClapperboardWithPeople from '@/shared/ui/images/ClapperboardWithPeople.webp';

import { ROUTES } from '@/shared/constants';

import { LayoutAuth } from '@/widgets/layouts';

/**
 * Начальная страница приложения при неавторизованном пользователе
 */
export const WelcomePage = () => {
  const { palette } = useTheme();
  return (
    <LayoutAuth
      image={ClapperboardWithPeople}
      imageHeight={560}
      imageWidth={516}
    >
      <Typography
        variant='h4'
        color={palette.primary.contrastText}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1
        }}
      >
        <span>Добро пожаловать</span>
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px'
          }}
        >
          <span style={{ marginTop: '-8px' }}>в</span>
          <StaticLogo />
        </span>
      </Typography>

      <Stack gap={2} width={400}>
        <Link to={ROUTES.auth.sign_in}>
          <Button
            variant='contained'
            size='large'
            sx={{ height: 50, width: '100%' }}
          >
            Войти
          </Button>
        </Link>
      </Stack>
    </LayoutAuth>
  );
};
