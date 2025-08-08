import type { Preview } from '@storybook/react-webpack5';
import React from 'react';
import { darkTheme, lightTheme } from '../src/styles/tokens.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#000000',
        },
      ],
    },
  },
  decorators: [
    (Story, context) => {
      const theme =
        context.globals.backgrounds?.value === '#000000'
          ? darkTheme
          : lightTheme;
      return (
        <div className={theme}>
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
