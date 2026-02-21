// src/theme.ts – Dark teal theme
import { createTheme } from '@mantine/core';

const teal: readonly [string, string, string, string, string, string, string, string, string, string] = [
  '#e6f7f5',
  '#b3e8e2',
  '#80d9cf',
  '#4dcabc',
  '#1abba9',
  '#0d9488',
  '#0f766e',
  '#115e59',
  '#134e4a',
  '#13403a',
];

const darkTealBg = '#0d1f1c';
const darkTealSurface = '#14332e';
const darkTealBorder = '#1e4d46';

export const theme = createTheme({
  fontFamily: 'Inter, system-ui, sans-serif',
  colors: {
    brand: teal,
    dark: [
      '#f1f5f9',
      '#e2e8f0',
      '#cbd5e1',
      '#94a3b8',
      '#64748b',
      '#475569',
      '#334155',
      '#1e293b',
      '#0f172a',
      '#020617',
    ],
  },
  primaryColor: 'brand',
  defaultRadius: 'md',
  components: {
    Button: {
      defaultProps: {
        size: 'md',
        radius: 'md',
      },
    },
    Input: {
      defaultProps: {
        size: 'md',
        radius: 'md',
      },
      styles: {
        input: {
          color: '#f1f5f9',
          backgroundColor: darkTealSurface,
          borderColor: darkTealBorder,
        },
      },
    },
    Textarea: {
      styles: {
        input: {
          color: '#f1f5f9',
          backgroundColor: darkTealSurface,
          borderColor: darkTealBorder,
        },
      },
    },
    Select: {
      styles: {
        input: {
          color: '#f1f5f9',
          backgroundColor: darkTealSurface,
          borderColor: darkTealBorder,
        },
      },
    },
  },
});
