import DoneIcon from '@mui/icons-material/Done';
import type { Meta, StoryObj } from '@storybook/react';

import { CustomAlert } from './CustomAlert';

const longMessage =
  'Это очень длинное сообщение, которое может занимать несколько строк и должно корректно' +
  ' переноситься на новую строку, чтобы пользователь мог прочитать всю информацию.';

const meta: Meta<typeof CustomAlert> = {
  title: 'UI/Components/CustomAlert',
  component: CustomAlert,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    message: {
      control: 'text',
      description: 'Сообщение уведомления'
    },
    severity: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
      description: 'Тип уведомления'
    },
    onClose: {
      action: 'closed',
      description: 'Обработчик закрытия'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    id: '1',
    message: 'Операция выполнена успешно!',
    severity: 'success'
  }
};

export const Error: Story = {
  args: {
    id: '2',
    message: 'Произошла ошибка при выполнении операции',
    severity: 'error'
  }
};

export const Warning: Story = {
  args: {
    id: '3',
    message: 'Внимание! Проверьте введенные данные',
    severity: 'warning'
  }
};

export const Info: Story = {
  args: {
    id: '4',
    message: 'Информация: Новые функции доступны в обновлении',
    severity: 'info'
  }
};

export const WithCustomIcon: Story = {
  args: {
    id: '5',
    message: 'Уведомление с кастомной иконкой',
    severity: 'success',
    icon: <DoneIcon />
  }
};

export const LongMessage: Story = {
  args: {
    id: '6',
    message: longMessage,
    severity: 'info'
  }
};
