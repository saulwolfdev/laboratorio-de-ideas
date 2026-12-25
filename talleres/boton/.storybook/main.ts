import type { StorybookConfig } from '@storybook/nextjs-vite'

export default {
  framework: '@storybook/nextjs-vite',
  stories: ['../ui/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
} satisfies StorybookConfig
