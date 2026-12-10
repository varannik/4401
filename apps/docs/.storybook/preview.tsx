import React from 'react';
import type { Preview } from '@storybook/react';

import { Poppins } from 'next/font/google';

const poppins = Poppins({ subsets: ['latin'], weight: ['600', '500', '400'] });
import '@repo/ui/styles.css';
import '../src/app/globals.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story) => (
      <main className={poppins.className}>
        <Story />
      </main>
    ),
  ],
  // @ts-ignore
};

export default preview;
