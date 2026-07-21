import type { Meta, StoryObj } from '@storybook/react';

import { BackButton } from './Back';

const meta: Meta<typeof BackButton> = {
  title: 'UI/Button/Back',
  component: BackButton,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    to: {
      control: 'text',
      description: 'Куда переходим (роут)'
    },
    text: {
      control: 'text',
      description: 'Текст кнопки'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    to: '/',
    text: 'Назад'
  }
};

export const WithCustomText: Story = {
  args: {
    to: '/profile',
    text: 'Вернуться к профилю'
  }
};
