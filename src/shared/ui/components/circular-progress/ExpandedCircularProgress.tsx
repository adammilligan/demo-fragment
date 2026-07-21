import { Box, BoxProps, CircularProgress } from '@mui/material';

interface IProps {
  size?: number;
}

/**
 * Индикатор прогресса на все доступное пространоство
 * @param root0 - пропсы
 * @param root0.size - размер индикатора
 */
export const ExpandedCircularProgress = ({
  size,
  ...otherProps
}: IProps & BoxProps) => {
  return (
    <Box
      flex={1}
      alignItems='center'
      justifyContent='center'
      display='flex'
      {...otherProps}
    >
      <CircularProgress size={size} />
    </Box>
  );
};
