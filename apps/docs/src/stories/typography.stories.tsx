import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '@repo/ui/text';

const meta = {
  title: 'Typography/Text',
  component: Text,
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
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextComponent: Story = {
  args: {
    children: 'Logged Out',
    tag: 'h1',
  },
};

export const AllTextVariants: Story = {
  args: {
    children: 'Logged Out',
  },
  argTypes: {
    asChild: { control: false },
    className: { control: false },
    tag: { control: false },
    children: { control: false },
    style: { control: false },
  },
  render: (args) => (
    <div className="space-y-4">
      <Text {...args} style="h1" tag="h1">
        Heading 1
      </Text>
      <Text {...args} style="h2" tag="h2">
        Heading 2
      </Text>
      <Text {...args} style="h3" tag="h3">
        Heading 3
      </Text>
      <Text {...args} style="h4" tag="h4">
        Heading 4
      </Text>
      <Text {...args} style="h5" tag="h5">
        Heading 5
      </Text>
      <Text {...args} style="menu" tag="p">
        Menu items
      </Text>
      <Text {...args} style="bodyCopy" tag="p">
        Body copy Body copy Body copy Body copy Body copy Body copy Body copy Body copy Body copy
        Body copy Body copy Body copy
      </Text>
    </div>
  ),
};
