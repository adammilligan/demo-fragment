import { TextField } from '@/shared/ui/components/textfield/Textfield';
import { TooltipDark } from '@/shared/ui/components/tooltip/Dark';

import Lock from '@/shared/ui/icons/Lock.svg';

interface IProps {
  tooltip?: string;
  label: string | null;
  value: string | undefined;
}

/**
 * Компонент для рендера заблокированных полей форм с тултипом
 * @param root0 - пропсы
 * @param root0.label - лэйбл поля
 * @param root0.value - значение поля
 * @param root0.tooltip - текст тултипа
 */
export const LockedTextField = ({ label, value, tooltip }: IProps) => {
  const textField = (
    <TextField
      label={label}
      value={value}
      disabled
      slotProps={{
        input: {
          endAdornment: <Lock />
        }
      }}
    />
  );

  if (!tooltip) {
    return textField;
  }

  return (
    <TooltipDark title={tooltip} placement='top'>
      {textField}
    </TooltipDark>
  );
};
