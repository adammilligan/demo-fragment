import { FormControl, FormHelperText, Stack } from '@mui/material';

interface IProps {
  isError: boolean;
  errorMessage?: string;
  isRequired?: boolean;
  children: React.ReactNode;
}

/**
 * Компонент обертка с состоянием для полей формы
 * @param root0 - пропсы
 * @param root0.isError - есть ли ошибка
 * @param root0.isRequired - обязательно ли поле
 * @param root0.errorMessage - сообщение об ошибке
 * @param root0.children - внутренний элемент, поле формы
 */
const FormFieldWrapper = ({
  isError,
  isRequired = false,
  errorMessage,
  children
}: IProps) => {
  return (
    <Stack>
      <FormControl fullWidth required={isRequired} error={isError}>
        {children}
        {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
      </FormControl>
    </Stack>
  );
};

export default FormFieldWrapper;
