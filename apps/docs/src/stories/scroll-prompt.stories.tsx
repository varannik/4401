import type { Meta, StoryObj } from '@storybook/react';
import { ScrollPrompt } from '@repo/ui/scroll-prompt';

const meta = {
  title: 'Click/ScrollPrompt',
  component: ScrollPrompt,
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
} satisfies Meta<typeof ScrollPrompt>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
