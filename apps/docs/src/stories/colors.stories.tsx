/* eslint-disable @typescript-eslint/no-explicit-any -- Stupid lint rule */
import type { StoryObj } from '@storybook/react';
import { Text } from '@repo/ui/text';

const meta = {
  title: 'Colors',
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: 'fullscreen',
  },
  decorators: [
    (Story: any) => (
      <div className="p-10">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

function ColorSwatch({ label, color }: { color: string; label: string }) {
  return (
    <div className="grid gap-y-2">
      <Text color="rock" style="h5" tag="p">
        {label}
      </Text>
      <div className={`w-full aspect-square ${color}`} />
    </div>
  );
}

export const Palette: Story = {
  render: () => (
    <div className="grid grid-cols-12 gap-10">
      <Text className="col-span-12" style="h3">
        Colour palette
      </Text>
      <div className="grid gap-4 lg:gap-10 col-span-12 lg:col-span-10 row-start-2 lg:col-start-3">
        <div className="grid grid-cols-4 gap-4 lg:gap-10">
          <ColorSwatch color="bg-rock" label="Rock" />
          <ColorSwatch color="bg-off-white" label="Off-white" />
          <ColorSwatch color="bg-serpentine" label="Serpentine" />
          <ColorSwatch color="bg-canyon" label="Canyon" />
        </div>
        <div className="grid grid-cols-5 gap-4 lg:gap-10">
          <ColorSwatch color="bg-earth" label="Earth" />
          <ColorSwatch color="bg-olivine" label="Olivine" />
          <ColorSwatch color="bg-sand" label="Sand" />
          <ColorSwatch color="bg-shale" label="Shale" />
          <ColorSwatch color="bg-calcite" label="Calcite" />
        </div>
      </div>
    </div>
  ),
};

export const Combinations: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="p-16 flex justify-between bg-rock">
        <div className="space-y-4">
          <Text color="white" style="h2" tag="h3">
            Off-white
          </Text>
          <Text color="canyon" style="h2" tag="h3">
            Canyon
          </Text>
          <Text color="calcite" style="h2" tag="h3">
            Calcite
          </Text>
          <Text color="sand" style="h2" tag="h3">
            Sand
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="white" style="bodyCopy" tag="h3">
            Off-white
          </Text>
          <Text color="calcite" style="bodyCopy" tag="h3">
            Canyon
          </Text>
          <Text color="sand" style="bodyCopy" tag="h3">
            Calcite
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-off-white">
        <div className="space-y-4">
          <Text color="rock" style="h2" tag="h3">
            Rock
          </Text>
          <Text color="canyon" style="h2" tag="h3">
            Canyon
          </Text>
          <Text color="earth" style="h2" tag="h3">
            Earth
          </Text>
          <Text color="shale" style="h2" tag="h3">
            Shale
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="rock" style="bodyCopy" tag="h3">
            Rock
          </Text>
          <Text color="earth" style="bodyCopy" tag="h3">
            Earth
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-serpentine">
        <div className="space-y-4">
          <Text color="white" style="h2" tag="h3">
            Off-white
          </Text>
          <Text color="calcite" style="h2" tag="h3">
            Calcite
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="white" style="bodyCopy" tag="h3">
            Off-white
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-canyon">
        <div className="space-y-4">
          <Text color="rock" style="h2" tag="h3">
            Rock
          </Text>
          <Text color="white" style="h2" tag="h3">
            Off-white
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="rock" style="bodyCopy" tag="h3">
            Rock
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-earth">
        <div className="space-y-4">
          <Text color="white" style="h2" tag="h3">
            Off-white
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="white" style="bodyCopy" tag="h3">
            Off-white
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-olivine">
        <div className="space-y-4">
          <Text color="rock" style="h2" tag="h3">
            Rock
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="rock" style="bodyCopy" tag="h3">
            Rock
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-shale">
        <div className="space-y-4">
          <Text color="white" style="h2" tag="h3">
            Off-white
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="white" style="bodyCopy" tag="h3">
            Off-white
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-sand">
        <div className="space-y-4">
          <Text color="rock" style="h2" tag="h3">
            Rock
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="rock" style="bodyCopy" tag="h3">
            Rock
          </Text>
        </div>
      </div>
      <div className="p-16 flex justify-between bg-calcite">
        <div className="space-y-4">
          <Text color="rock" style="h2" tag="h3">
            Rock
          </Text>
        </div>
        <div className="space-y-2">
          <Text color="rock" style="bodyCopy" tag="h3">
            Rock
          </Text>
        </div>
      </div>
    </div>
  ),
};
