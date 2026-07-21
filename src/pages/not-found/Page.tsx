import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Box, Button, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

import NotFoundImage from '@/shared/ui/images/NotFound.webp';

import { ROUTES } from '@/shared/constants';

/**
 * Страница при неправильном URL
 */
export const NotFoundPage = () => {
  const navigate = useNavigate();
  const { palette } = useTheme();

  return (
    <Stack
      display='flex'
      alignItems='center'
      gap={6}
      width='100%'
      sx={{
        px: { xs: 4, md: 0 },
        height: '100%',
        display: 'flex',
        justifyContent: 'center'
      }}
    >
      <Box
        component='img'
        src={NotFoundImage}
        sx={{
          width: '100%',
          maxWidth: { xs: '240px', sm: '300px', lg: '500px', xl: '590px' },
          maxHeight: { xs: '250px', sm: '430px', lg: '620px', xl: '610px' },
          mx: 10,
          my: { xs: 0, md: 5, lg: 10 }
        }}
      />
      <Typography
        variant='h4'
        color={palette.primary.contrastText}
        sx={{
          fontSize: { xs: '16px', sm: '34px' },
          fontWeight: { xs: 600, sm: 400 },
          textAlign: 'center'
        }}
      >
        Упс! Похоже, эта страница <br />
        не прошла кастинг
      </Typography>
      <Button
        color='secondary'
        size='large'
        variant='contained'
        sx={{
          height: 38,
          marginTop: { xs: 2, md: 4, lg: 8 },
          display: 'flex',
          alignItems: 'center',
          width: { xs: '100%', sm: 'fit-content' }
        }}
        onClick={() => navigate(ROUTES.root)}
      >
        <Typography
          fontWeight={500}
          mr={2}
          sx={{
            fontSize: { xs: '12px', sm: '16px' },
            lineHeight: { xs: '16px', sm: '26px' }
          }}
        >
          Перейти на главную
        </Typography>
        <ArrowForwardIosIcon
          sx={{ width: 16, height: 16, display: { xs: 'none', sm: 'block' } }}
        />
      </Button>
    </Stack>
  );
};
