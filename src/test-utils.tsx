// src/test-utils.tsx
import { render, RenderOptions } from '@testing-library/react';
import { MantineProvider, createTheme } from '@mantine/core';
import { ReactElement, ReactNode } from 'react';

// Create a minimal theme for tests
const testTheme = createTheme({
  colors: {
    brand: ['#0d1f1c', '#14332e', '#1e4d46', '#265d55', '#2e6d64', '#367d73', '#3e8d82', '#469d91', '#4eada0', '#56bda0'],
  },
});

// Custom wrapper with all necessary providers
function AllTheProviders({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={testTheme} defaultColorScheme="dark">
      {children}
    </MantineProvider>
  );
}

// Custom render function that includes providers
function customRender(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, { wrapper: AllTheProviders, ...options });
}

// Re-export everything from @testing-library/react
export * from '@testing-library/react';

// Override render with our custom version
export { customRender as render };