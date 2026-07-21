import { Stack } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useQuery } from '@tanstack/react-query';

import { ExpandedCircularProgress } from '@/shared/ui/components/circular-progress/ExpandedCircularProgress';

import { useErrorEffect } from '@/shared/lib/errors';

import { API_URLS } from '@/shared/api/main';

import { getTopUsers, UsersCard } from '@/entities/user';

/**
 * Список новых анкет
 */
export const UsersList = () => {
  const {
    data: usersData,
    error: usersError,
    isLoading: isUsersDataLoading
  } = useQuery({
    queryKey: [API_URLS.users.top],
    queryFn: getTopUsers
  });

  useErrorEffect(usersError);
  return (
    <Stack flex={1} width='100%'>
      {isUsersDataLoading ? (
        <ExpandedCircularProgress />
      ) : (
        <Grid container columnSpacing={4} rowSpacing={4}>
          {usersData?.users.map(user => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }}
              key={user.id}
              sx={{ minWidth: 250 }}
            >
              <UsersCard user={user} />
            </Grid>
          ))}
        </Grid>
      )}
    </Stack>
  );
};
