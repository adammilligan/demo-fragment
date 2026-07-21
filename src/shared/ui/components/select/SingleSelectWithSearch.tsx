import { useEffect, useState } from 'react';

import { Autocomplete, Radio, TextField } from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

import { ISelectValue } from '@/shared/types/select';

interface IProps {
  label: string;
  fieldName: string;
  isLoading: boolean;
  onInputChange: (value: string) => void;
  options: ISelectValue[];
  isRequired?: boolean;
}

/**
 * Компонент для выбора одного значения из списка с поиском
 * @param props - пропсы компонента
 * @param props.label - подпись поля
 * @param props.fieldName - имя поля в форме
 * @param props.isLoading - флаг загрузки
 * @param props.options - массив опций
 * @param props.onInputChange - функция обработки изменения в инпуте
 * @param props.isRequired - флаг обязательности поля
 */
export const SingleSelectWithSearch = ({
  label,
  fieldName,
  isLoading,
  onInputChange,
  isRequired = false,
  options
}: IProps) => {
  const [inputValue, setInputValue] = useState('');
  const { control } = useFormContext();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onInputChange(inputValue);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [inputValue]);

  return (
    <Controller
      name={fieldName}
      control={control}
      rules={{ required: isRequired }}
      render={({ field }) => {
        const selectedOption = options.find(
          option => option.id === field.value
        );

        return (
          <Autocomplete
            loading={isLoading}
            options={options}
            getOptionLabel={option => option?.name || ''}
            value={selectedOption || null}
            inputValue={inputValue}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            onChange={(_, newValue) => {
              field.onChange(newValue?.id || null);
              setInputValue(newValue?.name || '');
            }}
            renderInput={params => (
              <TextField
                {...params}
                label={label}
                slotProps={{ inputLabel: { shrink: true } }}
                placeholder={selectedOption ? '' : 'Выбрать...'}
                variant='outlined'
              />
            )}
            renderOption={(props, option) => (
              <li {...props} key={option.id}>
                <Radio checked={field.value === option.id} />
                {option.name}
              </li>
            )}
            onInputChange={(_, value, reason) => {
              if (reason === 'input' || reason === 'clear') {
                setInputValue(value);
              }
            }}
          />
        );
      }}
    />
  );
};
