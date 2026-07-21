import { Button, Stack, Typography } from '@mui/material';
import { createSearchParams, Link } from 'react-router-dom';

import PhotoSVG from '@/shared/ui/icons/Photo.svg';
import SettingsSVG from '@/shared/ui/icons/Settings.svg';

import { DIRECTOR_ROUTES } from '@/shared/constants';

/**
 * Кнопки поиска над хэдером
 */
export const SearchButtons = () => {
  return (
    <Stack
      direction='row'
      gap={3.5}
      sx={{ mb: 6, display: 'flex', maxWidth: 1312, width: '100%' }}
    >
      <Link
        to={`${DIRECTOR_ROUTES.actors.index.route}?${createSearchParams({
          tab: DIRECTOR_ROUTES.actors.index.tabs.searchByPhoto.route
        })}`}
      >
        <Button
          color='primary'
          variant='outlined'
          startIcon={<PhotoSVG />}
          sx={{ width: 270, height: 50 }}
        >
          <Typography fontWeight={500}>Искать по фото</Typography>
        </Button>
      </Link>
      <Link to={DIRECTOR_ROUTES.actors.index.route}>
        <Button
          color='primary'
          variant='contained'
          startIcon={<SettingsSVG />}
          sx={{ width: 270, height: 50 }}
        >
          <Typography fontWeight={500}>Найти по параметрам</Typography>
        </Button>
      </Link>
    </Stack>
  );
};
