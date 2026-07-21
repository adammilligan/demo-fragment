import { Box, Button, useTheme } from '@mui/material';
import { createSearchParams, useNavigate } from 'react-router-dom';

import { ACTOR_ROUTES } from '@/shared/constants';

import { Layout } from '@/widgets/layouts';

import { FilledProfileNotify } from './blocks/FilledProfileNotify';
import { CastingsList } from './castings/List';
import { ProjectsList } from './projects/List';

/**
 * Главная страница для актера
 */
export const ActorMainPage = () => {
  const { palette, shape } = useTheme();
  const navigate = useNavigate();

  const eventsCastingsRoute = `${ACTOR_ROUTES.events.index.route}?${createSearchParams(
    {
      tab: ACTOR_ROUTES.events.index.tabs.castings.route
    }
  )}`;
  return (
    <Layout type='dark' maxWidth={1500}>
      <FilledProfileNotify />
      <ProjectsList />
      <CastingsList />
      <Box
        display='flex'
        bgcolor={palette.custom.background}
        justifyContent='center'
        height='66px'
        width='100%'
      >
        <Button
          variant='contained'
          color='primary'
          size='large'
          onClick={() => navigate(eventsCastingsRoute)}
          sx={{
            alignSelf: 'center',
            width: '294px',
            zIndex: 10,
            position: 'fixed',
            bottom: 32,
            borderRadius: shape.borderL
          }}
        >
          Перейти ко всем кастингам
        </Button>
      </Box>
    </Layout>
  );
};
