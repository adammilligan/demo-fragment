import {
  Box,
  Divider,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup
} from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

import { Accordion } from '@/shared/ui/components/Accordion';
import { FiltersClearButton } from '@/shared/ui/components/filters/ClearButton';

import { filterDividerStyles } from './styles';

interface IOption {
  id?: string;
  value: string | boolean;
  label: string;
  name?: string;
}

interface IDependentField {
  fieldKey: string;
  resetValue: string | number | boolean | null;
}

interface IProps {
  title: string;
  fieldKey: string;
  options: IOption[];
  isLoading: boolean;
  isAccordionExpanded?: boolean;
  renderOptionContent?: (
    option: IOption,
    isSelected: boolean
  ) => React.ReactNode;
  dependentFields?: IDependentField[];
  onClear?: () => void;
}

/**
 * Компонент для фильтров с радио-кнопками
 * @param root0 - пропсы
 * @param root0.title - заголовок фильтра
 * @param root0.fieldKey - ключ поля в форме
 * @param root0.options - массив опций для радио-кнопок
 * @param root0.renderOptionContent - функция для рендеринга дополнительного контента под опцией
 * @param root0.dependentFields - массив зависимых полей, которые нужно сбросить при очистке или изменении значения
 * @param root0.onClear - callback при очистке
 * @param root0.isAccordionExpanded - развернут ли аккордион
 * @param root0.isLoading - флаг загрузки данных
 */
export const FiltersRadioGroup = ({
  title,
  fieldKey,
  options,
  isLoading,
  renderOptionContent,
  isAccordionExpanded = false,
  dependentFields = [],
  onClear
}: IProps) => {
  const { control, setValue } = useFormContext();

  /**
   * Обработчик изменения значения радио-кнопки
   * @param value - новое значение радио-кнопки
   */
  const handleChange = (value: string | boolean) => {
    setValue(fieldKey, value);
    dependentFields.forEach(({ fieldKey: dependentFieldKey, resetValue }) => {
      setValue(dependentFieldKey, resetValue);
    });
  };

  return (
    <>
      <Accordion
        isAccordionExpanded={isAccordionExpanded}
        styleVariant='contained'
        rightSlot={() => (
          <FiltersClearButton
            resetValue={null}
            fieldKey={fieldKey}
            onClear={onClear}
          />
        )}
        title={title}
      >
        <Controller
          name={fieldKey}
          control={control}
          render={({ field: { value, onChange: fieldOnChange } }) => (
            <FormControl fullWidth>
              <RadioGroup
                value={value}
                onChange={e => {
                  const newValue = e.target.value;
                  fieldOnChange(newValue);
                  handleChange(newValue);
                }}
              >
                {options.map(option => (
                  <Box key={option.id}>
                    <FormControlLabel
                      disabled={isLoading}
                      sx={{ ml: 0 }}
                      value={option.value}
                      control={<Radio />}
                      label={option.label}
                    />
                    {renderOptionContent?.(option, value === option.value)}
                  </Box>
                ))}
              </RadioGroup>
            </FormControl>
          )}
        />
      </Accordion>
      <Divider variant='middle' sx={filterDividerStyles} />
    </>
  );
};
