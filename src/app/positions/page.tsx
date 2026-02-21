'use client';

import Link from 'next/link';
import { Box, Title, Text, Button, Group } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { PositionTree } from '@/components/PositionTree';

export default function PositionsPage() {
  return (
    <Box className="min-h-[calc(100vh-56px)] bg-[var(--app-bg)]">
      <div className="container mx-auto px-4 py-8">
        <Group justify="space-between" align="center" mb="xl">
          <Link href="/">
            <Button variant="subtle" color="teal" leftSection={<IconArrowLeft size={18} />} className="text-teal-300">
              Back to Home
            </Button>
          </Link>
        </Group>
        <Box mb="xl">
          <Title order={1} className="mb-1 text-slate-100">
            Organization Hierarchy
          </Title>
          <Text c="dimmed" size="sm" className="text-slate-400">
            View and manage positions in tree mode. Click a position to edit or delete.
          </Text>
        </Box>
        <Box className="rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 shadow-xl">
          <PositionTree showAddButton />
        </Box>
      </div>
    </Box>
  );
}
