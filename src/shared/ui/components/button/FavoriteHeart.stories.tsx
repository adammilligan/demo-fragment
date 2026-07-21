import type { Meta, StoryObj } from '@storybook/react';

import { FavoriteHeartButton } from './FavoriteHeart';

const meta: Meta<typeof FavoriteHeartButton> = {
  title: 'UI/Button/FavoriteHeart',
  component: FavoriteHeartButton,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    isBookmarked: {
      control: 'boolean',
      description: 'В избранном или нет'
    },
    isLoading: {
      control: 'boolean',
      description: 'Состояние загрузки'
    },
    onClick: {
      action: 'clicked',
      description: 'Обработчик клика'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isBookmarked: false,
    isLoading: false
  }
};

export const Bookmarked: Story = {
  args: {
    isBookmarked: true,
    isLoading: false
  }
};

export const Loading: Story = {
  args: {
    isBookmarked: false,
    isLoading: true
  }
};

export const BookmarkedLoading: Story = {
  args: {
    isBookmarked: true,
    isLoading: true
  }
};

export const WithBackground: Story = {
  args: {
    isBookmarked: false,
    isLoading: false,
    sx: {
      position: 'relative',
      background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
      borderRadius: '8px',
      width: '200px',
      height: '150px'
    }
  }
};
