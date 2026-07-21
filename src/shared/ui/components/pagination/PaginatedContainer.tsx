import { ReactNode } from 'react';

import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  SxProps,
  Theme,
  useTheme
} from '@mui/material';
import Grid from '@mui/material/Grid2';

import { CustomPagination } from '@/shared/ui/components/pagination/CustomPagination';

import ArrowDropDown from '@/shared/ui/icons/ArrowDropDown.svg';

interface IProps {
  totalItems: number;
  page: number;
  sx?: SxProps<Theme>;
  perPage?: number;
  changePerPage?: (currentPage: number) => void;
  changePage: (currentPage: number) => void;
  children: ReactNode;
  loadMoreElements?: () => void;
  isLoading?: boolean;
  isLoadMoreActive?: boolean;
  renderLeftSlot?: () => ReactNode;
}

const perPageList: { value: number; label: string }[] = [
  { value: 10, label: '10' },
  { value: 20, label: '20' },
  { value: 30, label: '30' }
];

interface IPerPageSelectProps {
  totalItems: number;
  changePerPage?: (currentPage: number) => void;
  perPage?: number;
}

/**
 * Компонент селекта для выбора количества элементов на одной странице списка
 * @param root0 - пропсы
 * @param root0.totalItems - всего элементов
 * @param root0.changePerPage - смена количества элементов
 * @param root0.perPage - текущее количество элементов
 */
const PerPageSelect = ({
  totalItems,
  changePerPage,
  perPage
}: IPerPageSelectProps) => {
  const { shape } = useTheme();
  return (
    totalItems > 0 &&
    changePerPage && (
      <Box display='flex' ml='auto'>
        <FormControl variant='outlined' size='small'>
          <InputLabel id='items-per-page-label'>Количество</InputLabel>
          <Select
            labelId='items-per-page-label'
            value={perPage}
            onChange={e => changePerPage(Number(e.target.value))}
            label='Количество'
            sx={{ width: '130px', borderRadius: shape.borderM }}
            IconComponent={props => (
              <ArrowDropDown {...props} fontSize='24px' />
            )}
          >
            {perPageList.map(({ value, label }) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    )
  );
};

/**
 * Контейнер с пагинацией, управлением вывода количества элементов и дополнительной подгрузкой для списков
 * @param root0 - Пропсы компонента
 * @param root0.totalItems - Общее количество элементов
 * @param root0.children - Рендер списка
 * @param root0.page - Текущая страницы
 * @param root0.changePerPage - Смена количества элементов на странице
 * @param root0.changePage - Смена страницы
 * @param root0.perPage - Текущее количество айтемов на странице
 * @param root0.loadMoreElements - Обработка загрузки дополнительных элементов
 * @param root0.isLoading - Общее состояние загрузки данных
 * @param root0.isLoadMoreActive - Активна ли подгрузка дополнительных элементов
 * @param root0.sx - стили контейнера
 * @param root0.renderLeftSlot - Рендер левого слота
 */
export const PaginatedContainer = ({
  totalItems,
  children,
  page,
  perPage = 10,
  changePerPage,
  changePage,
  sx,
  loadMoreElements,
  renderLeftSlot,
  isLoadMoreActive,
  isLoading
}: IProps) => {
  const pagesCount = Math.ceil(totalItems / perPage);

  // Определяем состояние загрузки для кнопки "Показать ещё"
  const isButtonLoading = isLoading && isLoadMoreActive;

  return (
    <Box
      sx={{
        alignItems: 'center',
        mr: 'auto',
        ml: 0,
        flex: 1,
        width: '100%',
        ...sx
      }}
    >
      <Box
        display='flex'
        justifyContent='space-between'
        mb={4}
        alignItems='center'
      >
        {renderLeftSlot && renderLeftSlot()}
        <PerPageSelect
          changePerPage={changePerPage}
          perPage={perPage}
          totalItems={totalItems}
        />
      </Box>

      <Grid container spacing={4}>
        {children}
      </Grid>

      {isButtonLoading ? (
        <Stack flex={1} alignItems='center' margin={4}>
          <CircularProgress />
        </Stack>
      ) : (
        <>
          {loadMoreElements && page + 1 <= pagesCount && (
            <Box display='flex' justifyContent='center' margin={4}>
              <Button
                onClick={loadMoreElements}
                variant='contained'
                color='primary'
                size='large'
                sx={{ width: 294 }}
              >
                Показать ещё
              </Button>
            </Box>
          )}

          {totalItems > 0 && (
            <CustomPagination
              count={pagesCount}
              page={page}
              onChange={changePage}
            />
          )}
        </>
      )}
    </Box>
  );
};
