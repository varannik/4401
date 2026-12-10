import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@repo/ui/button';

const meta = {
  title: 'Click/Button',
  component: Button,
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div className="p-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
    style: 'solidHigh',
  },
  argTypes: {
    asChild: { control: false },
    className: { control: false },
  },
};

export const AllVariants: Story = {
  args: {
    children: 'Logged Out',
  },
  render: (args) => (
    <div className="block">
      <Button {...args} style="solidHigh">
        Solid High
      </Button>
      <Button {...args} style="solidMedium">
        Solid Medium
      </Button>
      <Button {...args} style="solidLow">
        Solid Low
      </Button>
      <Button {...args} style="ghost">
        Ghost Button
      </Button>
      <Button {...args} style="typeStyle">
        Type style
      </Button>
      <Button {...args} style="icon">
        Type style
      </Button>
    </div>
  ),
};
