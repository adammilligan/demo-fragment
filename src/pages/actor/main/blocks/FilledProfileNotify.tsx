import { KeyboardArrowRight } from '@mui/icons-material';
import {
  alpha,
  Box,
  Button,
  CircularProgress,
  Palette,
  Stack,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link } from 'react-router-dom';

import { useAppSelector } from '@/shared/lib/redux';

import { ACTOR_ROUTES } from '@/shared/constants';

/**
 * Цвет прогресс бара круга
 * @param fullnessPercent - проценты заполненности профиля
 * @param palette - объект цветов
 */
const getProgressColor = (
  fullnessPercent: number,
  palette: Palette
): string => {
  if (fullnessPercent < 25) return palette.error.main;
  if (fullnessPercent < 50) return palette.secondary.main;
  return palette.success.main;
};

/**
 * Цвет заднего фона
 * @param fullnessPercent - проценты заполненности профиля
 * @param palette - объект цветов
 */
const getBackgroundGradient = (
  fullnessPercent: number,
  palette: Palette
): string => {
  if (fullnessPercent < 25)
    return `radial-gradient(
            ellipse at top right,
            ${alpha(palette.secondary.light, 0.6)} 0%, 
            ${alpha(palette.secondary.main, 0.6)} 32%, 
            ${alpha(palette.secondary.dark, 0.6)} 87.5%
          )`;
  if (fullnessPercent < 50)
    return `radial-gradient(66% 294.64% at 87.2% -74.11%, rgba(255, 210, 97, 0.6) 0%, rgba(255, 210, 97, 0.6) 32%, 
      ${alpha(palette.secondary.main, 0.6)} 87.5%);`;

  return `linear-gradient(267.06deg, rgba(153, 255, 170, 0.8) 3.42%, rgba(221, 255, 218, 0.70902) 99.07%);`;
};

/**
 * Уведомление о незаполненности профиля актера
 */
export const FilledProfileNotify = () => {
  const { palette, shadows } = useTheme();
  const fullnessPercent = useAppSelector(
    state => state.user.data.profile_fullness_percent
  );

  if (fullnessPercent >= 100) return null;

  return (
    <Stack alignItems='flex-start' px={6} width='100%'>
      <Box
        width={420}
        sx={{
          background: palette.common.white,
          boxShadow: shadows[17],
          borderRadius: '24px',
          marginBottom: '16px'
        }}
      >
        <Stack
          width='100%'
          height='100%'
          direction='row'
          sx={{
            background: getBackgroundGradient(fullnessPercent, palette),
            padding: '16px 24px',
            borderRadius: '24px'
          }}
        >
          <Box
            width={68}
            height={68}
            sx={{
              flexGrow: 1,
              flexShrink: 0,
              position: 'relative',
              backgroundColor: '#ECEFF1',
              borderRadius: '50%',
              boxShadow: shadows[4],
              marginRight: '24px'
            }}
          >
            <CircularProgress
              variant='determinate'
              value={fullnessPercent}
              size={68}
              thickness={6}
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                color: getProgressColor(fullnessPercent, palette),
                borderRadius: '50%',
                [`& .MuiCircularProgress-circle`]: {
                  strokeLinecap: 'round'
                }
              }}
            />
            <Box
              width={50}
              height={50}
              sx={{
                backgroundColor: palette.common.white,
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                boxShadow: '2px 4px 4px 0px #00000033;'
              }}
            >
              <Typography variant='h8' component='div'>
                {`${fullnessPercent}%`}
              </Typography>
            </Box>
          </Box>
          <Stack
            sx={{
              justifyContent: 'space-between',
              alignItems: 'flex-start'
            }}
          >
            <Typography variant='subtitle2' sx={{}}>
              {fullnessPercent < 50
                ? 'Заполните портфолио на 50% и увеличьте ваши шансы на успех!'
                : 'Заполненное портфолио получает больше предложений!'}
            </Typography>
            <Link
              to={ACTOR_ROUTES.profile.index.route}
              style={{
                textDecoration: 'none'
              }}
            >
              <Typography
                variant='subtitle2'
                color='primary.main'
                sx={{ display: 'inline-flex' }}
              >
                <Button size='small' sx={{ gap: 2 }}>
                  Продолжить заполнение
                  <KeyboardArrowRight />
                </Button>
              </Typography>
            </Link>
          </Stack>
        </Stack>
      </Box>
    </Stack>
  );
};
