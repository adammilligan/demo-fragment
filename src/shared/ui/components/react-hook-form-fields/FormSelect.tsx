import {
  Box,
  Checkbox,
  Chip,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Radio,
  Select,
  SelectProps,
  Stack,
  Typography
} from '@mui/material';
import { ClearIcon } from '@mui/x-date-pickers';
import { Controller, useFormContext } from 'react-hook-form';

import ArrowDropDown from '@/shared/ui/icons/ArrowDropDown.svg';

import { ISelectValue } from '@/shared/types/select';

import { SelectPlaceholder } from '../select/SelectPlaceholder';
import FormFieldWrapper from './FormFieldWrapper';

interface IProps {
  fieldName: string;
  options?: ISelectValue[];
}

/**
 * Компонент поля выбора для формы.
 * @param props - Свойства компонента.
 * @param props.fieldName - название поля для формы
 * @param props.required - обязательно ли поле
 * @param props.options - опции для селекта
 * @param props.label - лейбл для селекта
 * @param props.multiple - разрешить множественный выбор
 * @returns - Рендер компонента.
 */
export const FormSelect = ({
  label,
  fieldName,
  required = false,
  options = [],
  multiple = false,
  ...otherProps
}: IProps & SelectProps) => {
  const { control, setValue } = useFormContext();

  /**
   * Очистить выбранные опции в мульти селекте
   */
  const clearMultiSelect = () => {
    setValue(fieldName, multiple ? [] : null);
  };

  /**
   * Удалить выбранную опцию из мультиселекта
   * @param fieldValues - Выбранные значения в селекте
   * @param id - ID удаляемой опции
   */
  const removeSelectedOption = (fieldValues: string[], id: string) => {
    const currentValue = fieldValues || []; //Обработка случая, когда поле пустое
    const newValue = currentValue.filter(value => value !== id);
    setValue(fieldName, newValue);
  };

  /**
   * Отрисовать выбранное значение
   * @param fieldValues - Выбранные значения в селекте
   */
  const renderSelectedValue = (fieldValues: string[] | string) => {
    if (multiple) {
      const selectedIds = fieldValues as string[];
      if (!selectedIds || selectedIds.length === 0) {
        return <SelectPlaceholder />;
      }
      const selectedOptions = options.filter(option =>
        selectedIds.includes(option.id)
      );
      const displayedOptions = selectedOptions.slice(0, 2);
      const remainingOptionsCount =
        selectedOptions.length - displayedOptions.length;
      return (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          {displayedOptions.map(value => (
            <Chip
              key={value.id}
              label={value.name}
              onMouseDown={event => {
                event.stopPropagation();
              }}
              onDelete={() => removeSelectedOption(selectedIds, value.id)}
            />
          ))}
          {remainingOptionsCount > 0 && (
            <Typography>ещё {remainingOptionsCount}...</Typography>
          )}
        </Box>
      );
    } else {
      const selectedId = fieldValues as string;
      if (!selectedId) {
        return <SelectPlaceholder />;
      }
      const selectedOption = options.find(option => option.id === selectedId);
      return selectedOption ? selectedOption.name : '';
    }
  };

  /**
   * Отрисовка инпута для селекта с кнопкой очистки для мультиселекта
   * @param selectedValues - Выбранные значения
   */
  const renderOutlinedInput = (selectedValues: string[]) => (
    <OutlinedInput
      label={label}
      endAdornment={
        multiple &&
        selectedValues.length > 0 && (
          <IconButton
            onClick={clearMultiSelect}
            sx={{ mr: 2.5 }}
            size='small'
            aria-label='clear'
          >
            <ClearIcon fontSize='small' />
          </IconButton>
        )
      }
    />
  );

  return (
    <Stack>
      <Controller
        name={fieldName}
        control={control}
        rules={required ? { required: 'Поле обязательно для заполнения' } : {}}
        render={({ field, fieldState }) => (
          <FormFieldWrapper
            isRequired={required}
            isError={!!fieldState.error}
            errorMessage={fieldState.error?.message}
          >
            <InputLabel shrink>{label}</InputLabel>
            <Select
              {...field}
              label={label}
              displayEmpty
              multiple={multiple}
              input={renderOutlinedInput(field.value)}
              value={field.value || (multiple ? [] : '')}
              renderValue={() => renderSelectedValue(field.value)}
              IconComponent={props => (
                <ArrowDropDown {...props} fontSize='24px' />
              )}
              required={required}
              {...otherProps}
            >
              {options.map(option => (
                <MenuItem key={option.id} value={option.id}>
                  {multiple ? (
                    <Checkbox checked={field.value.includes(option.id)} />
                  ) : (
                    <Radio checked={field.value === option.id} />
                  )}
                  {option.name}
                </MenuItem>
              ))}
            </Select>
          </FormFieldWrapper>
        )}
      />
    </Stack>
  );
};
