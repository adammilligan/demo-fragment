import { Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useTheme } from '@mui/material/styles';
import { createSearchParams, Link as RouterLink } from 'react-router-dom';

import { ExpandedCircularProgress } from '@/shared/ui/components/circular-progress/ExpandedCircularProgress';

import { ACTOR_ROUTES } from '@/shared/constants';

import { ActorCastingCard, ICasting, useCastings } from '@/entities/castings';

import { ActorCastingActions } from '@/widgets/casting';

/**
 * Список кастингов
 */
export const CastingsList = () => {
  const { castingsData, isLoading } = useCastings({
    variant: 'new'
  });

  const eventsCastingsRoute = `${ACTOR_ROUTES.events.index.route}?${createSearchParams(
    {
      tab: ACTOR_ROUTES.events.index.tabs.castings.route
    }
  )}`;

  const { palette } = useTheme();
  /**
   * Отрисовка кнопок действий актера с кастингом
   * @param casting - данные о кастинге
   */
  const renderCastingActions = (casting: ICasting) => {
    const isDisabled = casting.deleted || casting.status.id === 'complete';
    return (
      <ActorCastingActions
        isDisabled={isDisabled}
        castingId={casting.id}
        isExcerptRequired={casting.excerpt_required}
        excerptData={casting.excerpt}
        respondStatus={casting.response_status}
        isHasInvitation={casting.has_invitation}
        isHasResponse={casting.has_response}
        invitationId={casting.invitation_id}
        invitationStatus={casting.invitation_status}
        bookmarked={casting.bookmarked}
      />
    );
  };

  return (
    <Stack
      gap={6}
      p={6}
      bgcolor={palette.custom.background}
      flex={1}
      width='100%'
      sx={{ borderTopLeftRadius: 24, borderTopRightRadius: 24 }}
    >
      <Typography
        variant='h5'
        component={RouterLink}
        to={eventsCastingsRoute}
        sx={{
          textDecoration: 'none',
          cursor: 'pointer',
          color: palette.text.primary
        }}
      >
        Новые кастинги
      </Typography>

      {isLoading ? (
        <ExpandedCircularProgress />
      ) : (
        castingsData && (
          <Grid container spacing={4}>
            {castingsData.castings.map(casting => (
              <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }} key={casting.id}>
                <ActorCastingCard
                  casting={casting}
                  actions={() => renderCastingActions(casting)}
                />
              </Grid>
            ))}
          </Grid>
        )
      )}
    </Stack>
  );
};
