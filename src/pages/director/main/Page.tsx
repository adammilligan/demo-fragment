import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { DIRECTOR_ROUTES } from '@/shared/constants';

import { CreateProjectAction } from '@/features/project';

import { Header } from '@/widgets/header';
import { Layout } from '@/widgets/layouts';

import { SearchButtons } from './blocks/SearchButtons';
import { UsersList } from './users/List';

/**
 * Главная страница для режиссера
 */
export const DirectorMainPage = () => {
  const navigate = useNavigate();

  /**
   * Отрисовка кнопки ведущей на страницу создания проекта
   */
  const renderCreateProjectButton = () => <CreateProjectAction />;

  const renderHeader = (
    <Header
      title='Новые анкеты'
      renderRightSlot={renderCreateProjectButton}
      containerStyles={{
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    />
  );
  return (
    <Layout
      slotProps={{
        actionsWrapper: { alignItems: 'flex-start' }
      }}
      downSlot={renderHeader}
      upSlot={<SearchButtons />}
    >
      <UsersList />
      <Box display='flex' justifyContent='center' mt='66px'>
        <Button
          onClick={() => navigate(DIRECTOR_ROUTES.actors.index.route)}
          variant='contained'
          color='primary'
          size='large'
          sx={{ width: 294, zIndex: 10, position: 'fixed', bottom: 32 }}
        >
          Посмотреть все анкеты
        </Button>
      </Box>
    </Layout>
  );
};
