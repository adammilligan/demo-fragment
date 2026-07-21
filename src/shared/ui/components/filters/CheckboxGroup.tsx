import { useMemo, useState } from 'react';

import {
  Box,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormGroup,
  TextField,
  Typography
} from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';

import { Accordion } from '@/shared/ui/components/Accordion';

import ZoomGlass from '@/shared/ui/icons/ZoomGlass.svg';

import { useAppSelector } from '@/shared/lib/redux';

import {
  TCastingsClassifierKey,
  TClassifierKey
} from '@/shared/types/classifiers';
import { ISelectValue } from '@/shared/types/select';

import { ExpandedCircularProgress } from '../circular-progress/ExpandedCircularProgress';
import { FiltersClearButton } from './ClearButton';
import { filterDividerStyles } from './styles';

interface IProps {
  title: string;
  formKey: string;
  isLoading?: boolean;
  isAddSearch?: boolean;
  isAddDivider?: boolean;
  isDisabled?: boolean;
  isAccordionExpanded?: boolean;
  classifierType?: 'general' | 'castings';
  onChange?: (newValues: string[]) => void;
  onSearchChange?: (query: string) => void;
}

// Либо передаем classifierKey для получения опций из классификатора, либо options для отображения переданных опций
type TConditionProps =
  | {
      classifierKey: TClassifierKey | TCastingsClassifierKey;
      options?: never;
    }
  | { classifierKey?: never; options: ISelectValue[] };

/**
 * Получает отображаемые опции с учетом приоритета options над filteredClassifiers
 * @param options - опции для чекбоксов
 * @param filteredClassifiers - отфильтрованные классификаторы
 */
const getDisplayedOptions = (
  options: ISelectValue[] | undefined,
  filteredClassifiers: ISelectValue[] | undefined
): ISelectValue[] | undefined => {
  if (options) return options;
  return filteredClassifiers;
};

/**
 * Компонент группы чекбоксов для фильтров
 * @param root0 - пропсы
 * @param root0.classifierKey - ключ поля в классификаторе для получения опций из классификатора
 * @param root0.title - заголовок
 * @param root0.isAddSearch - добавлять ли поиск
 * @param root0.isAddDivider - добавлять ли разделитель
 * @param root0.options - опции для чекбоксов
 * @param root0.classifierType - тип классификаторов (general или castings)
 * @param root0.formKey - ключ поля в форме
 * @param root0.isLoading - флаг загрузки данных
 * @param root0.onChange - callback при изменении значений
 * @param root0.onSearchChange - callback при изменении поискового запроса
 * @param root0.isAccordionExpanded - развернут ли аккордион
 * @param root0.isDisabled - флаг отключения чекбоксов
 */
export const FiltersCheckboxGroup = ({
  classifierKey,
  formKey,
  title,
  isLoading,
  isDisabled = false,
  isAddSearch = false,
  isAddDivider = true,
  isAccordionExpanded = false,
  options,
  classifierType = 'general',
  onChange,
  onSearchChange
}: IProps & TConditionProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const { control } = useFormContext();

  const classifiers = useAppSelector(
    state => state.classifiers[classifierType]
  );

  const filteredClassifiers = useMemo(() => {
    if (options) return;
    if (!searchQuery) {
      return classifiers[classifierKey as keyof typeof classifiers];
    }
    const lowerCaseQuery = searchQuery.toLowerCase();
    return (
      classifiers[classifierKey as keyof typeof classifiers] as ISelectValue[]
    )?.filter(item => item.name.toLowerCase().includes(lowerCaseQuery));
  }, [searchQuery, classifiers, classifierKey, options]);

  const displayedOptions = useMemo(
    () => getDisplayedOptions(options, filteredClassifiers),
    [options, filteredClassifiers]
  );

  /**
   * Обработчик изменения поискового запроса
   * @param e - событие
   */
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearchChange?.(value);
  };

  return (
    <>
      <Accordion
        isAccordionExpanded={isAccordionExpanded}
        styleVariant='contained'
        rightSlot={() => (
          <FiltersClearButton resetValue={[]} fieldKey={formKey} />
        )}
        title={title}
      >
        {isAddSearch && (
          <TextField
            fullWidth
            sx={{ mb: 4 }}
            size='small'
            onChange={handleSearchChange}
            slotProps={{
              input: {
                endAdornment: <ZoomGlass />
              }
            }}
            placeholder='Начните печатать'
            label='Найти'
          />
        )}
        <Controller
          name={formKey}
          control={control}
          render={({ field: { value, onChange: fieldOnChange } }) => (
            <FormControl sx={{ width: '100%' }}>
              <Box
                sx={{
                  maxHeight: '210px',
                  overflowY: 'scroll'
                }}
              >
                <FormGroup>
                  {isLoading ? (
                    <ExpandedCircularProgress size={20} />
                  ) : (
                    displayedOptions &&
                    !displayedOptions.length && (
                      <Typography
                        variant='subtitle2'
                        textAlign='center'
                        color='text.primary'
                      >
                        Ничего не найдено
                      </Typography>
                    )
                  )}
                  {displayedOptions?.map((item: ISelectValue) => (
                    <FormControlLabel
                      disabled={isDisabled}
                      sx={{ ml: 0 }}
                      key={item.id}
                      control={
                        <Checkbox
                          checked={value?.includes(item.id)}
                          onChange={() => {
                            const newValues = value?.includes(item.id)
                              ? value.filter((id: string) => id !== item.id)
                              : [...(value || []), item.id];
                            fieldOnChange(newValues);
                            onChange?.(newValues);
                          }}
                        />
                      }
                      label={item.name}
                    />
                  ))}
                </FormGroup>
              </Box>
            </FormControl>
          )}
        />
      </Accordion>
      {isAddDivider && <Divider variant='middle' sx={filterDividerStyles} />}
    </>
  );
};
