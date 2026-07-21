import { Box, Pagination as MuiPagination } from '@mui/material';

interface IProps {
  count: number;
  page: number;
  onChange: (page: number) => void;
}

/**
 * Компонент пагинации со стилями
 * @param root0 - пропсы компонента
 * @param root0.count - количество страниц
 * @param root0.page - текущая страница
 * @param root0.onChange - смена страницы
 */
export const CustomPagination = ({ count, page, onChange }: IProps) => {
  return (
    <Box display='flex' alignItems='center' mt={2} flexDirection='column'>
      <MuiPagination
        count={count}
        color='primary'
        page={page}
        onChange={(_, value) => onChange(value)}
      />
    </Box>
  );
};
