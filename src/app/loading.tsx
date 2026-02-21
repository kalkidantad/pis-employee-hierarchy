import { Box, Loader, Text } from '@mantine/core';

export default function Loading() {
  return (
    <Box className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-[var(--app-bg)]">
      <Loader color="teal" size="lg" />
      <Text size="sm" c="dimmed" className="text-slate-400">
        Loading...
      </Text>
    </Box>
  );
}
