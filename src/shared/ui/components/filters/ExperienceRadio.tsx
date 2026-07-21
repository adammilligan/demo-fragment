import { FiltersRadioGroup } from '@/shared/ui/components/filters/RadioGroup';

interface IProps {
  isLoading: boolean;
}

/**
 * Фильтр с радио кнопками для опыта работы
 * @param root0 - пропсы
 * @param root0.isLoading - флаг загрузки данных
 */
export const FiltersExperienceRadio = ({ isLoading }: IProps) => {
  return (
    <FiltersRadioGroup
      isLoading={isLoading}
      title='Опыт работы'
      fieldKey='experience'
      options={[
        { value: 'true', label: 'С опытом' },
        { value: 'false', label: 'Без опыта' }
      ]}
    />
  );
};
