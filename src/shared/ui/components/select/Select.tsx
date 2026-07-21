import {
  FormControl,
  FormControlProps,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select as MUISelect,
  Radio,
  SelectChangeEvent,
  SelectProps,
  Typography
} from '@mui/material';

import { ISelectValue } from '@/shared/types/select';

export interface ISelectProps {
  options: readonly ISelectValue[];
  error?: string | null;
  selectProps?: SelectProps;
  formControlProps?: FormControlProps;
  onChange?: (value: ISelectValue) => void;
}

/**
 * Расширенный селект с лейблом и выводом ошибок
 * @param root0 Пропсы
 * @param root0.selectProps Пропсы для элемента Select
 * @param root0.formControlProps Пропсы для элемента FormControl
 * @param root0.selectProps.label Заголовок
 * @param root0.options Список опций
 * @param root0.error Ошибка
 * @param root0.onChange - изменение значения
 */
export const Select = ({
  options,
  error,
  selectProps: { label, ...otherSelectProps } = {},
  formControlProps,
  onChange
}: ISelectProps) => {
  /**
   * Обработчик изменения значения селекта
   * @param event Событие изменения
   */
  const handleChange = (event: SelectChangeEvent<unknown>) => {
    const selectedValue = options.find(
      option => option.id === event.target.value
    );
    if (onChange && selectedValue) {
      onChange(selectedValue);
    }
  };

  return (
    <FormControl error={!!error} {...formControlProps}>
      {label && <InputLabel>{label}</InputLabel>}

      <MUISelect
        label={label}
        value={
          options.find(option => option.id === otherSelectProps.value)?.id || ''
        }
        onChange={handleChange}
        renderValue={value => {
          const valueName =
            options.find(option => option.id === value)?.name || '';
          return <Typography>{valueName}</Typography>;
        }}
        {...otherSelectProps}
      >
        {options.map(option => (
          <MenuItem key={option.id} value={option.id}>
            <Radio
              checked={otherSelectProps.value === option.id}
              value={option.id}
              style={{ marginRight: 4 }}
            />

            {option.name}
          </MenuItem>
        ))}
      </MUISelect>

      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};
