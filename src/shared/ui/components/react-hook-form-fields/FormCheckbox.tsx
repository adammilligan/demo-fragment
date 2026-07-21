import { Checkbox, FormControlLabel } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

interface IProps {
  name: string;
  label: string;
}

/**
 * Компонент чекбокса для формы
 * @param root0 - Свойства компонента.
 * @param root0.name - название поля в форме
 * @param root0.label - Заголовок чекбокса
 */
const FormCheckbox = ({ name, label }: IProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <FormControlLabel
          sx={{ ml: 0 }}
          control={<Checkbox {...field} checked={field.value} />}
          label={label}
        />
      )}
    />
  );
};

export default FormCheckbox;
