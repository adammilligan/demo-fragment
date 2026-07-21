import type { Meta, StoryObj } from '@storybook/react';

import { SplashScreen } from './SplashScreen';

const meta: Meta<typeof SplashScreen> = {
  title: 'UI/Components/SplashScreen',
  component: SplashScreen,
  parameters: {
    layout: 'fullscreen'
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithBackground: Story = {
  /**
   * Рендер компонента
   */
  render: () => (
    <div
      style={{
        height: '100vh',
        background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <SplashScreen />
    </div>
  )
};

export const InContainer: Story = {
  /**
   * Рендер компонента
   */
  render: () => (
    <div
      style={{
        height: '400px',
        width: '600px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        background: '#f5f5f5'
      }}
    >
      <SplashScreen />
    </div>
  )
};
