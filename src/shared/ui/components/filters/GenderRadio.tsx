import { FiltersRadioGroup } from '@/shared/ui/components/filters/RadioGroup';

import { useAppSelector } from '@/shared/lib/redux';

interface IProps {
  isLoading: boolean;
}

/**
 * Фильтр с радио кнопками для пола
 * @param root0 - пропсы
 * @param root0.isLoading - флаг загрузки данных
 */
export const FiltersGenderRadio = ({ isLoading }: IProps) => {
  const classifiers = useAppSelector(state => state.classifiers.general);

  return (
    <FiltersRadioGroup
      isLoading={isLoading}
      title='Пол'
      fieldKey='gender'
      options={
        classifiers['gender']?.map(option => ({
          id: option.id,
          value: option.id,
          label: option.name
        })) || []
      }
    />
  );
};
