// src/app/page.tsx
'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Box, Title, Text, Button, Group } from '@mantine/core';
import { IconHierarchy2, IconPlus } from '@tabler/icons-react';
import { PositionTree } from '@/components/PositionTree';
import PositionForm from '@/components/PositionForm';

export default function Home() {
  // Why: keep SPA behavior – after creating a position in the left form,
  // we bump this key so PositionTree remounts and refetches its tree
  // without a full page reload.
  const [treeKey, setTreeKey] = useState(0);

  return (
    <Box className="min-h-[calc(100vh-56px)] bg-[var(--app-bg)]">
      <div className="container mx-auto px-4 py-8">
        <Group justify="space-between" align="flex-end" mb="xl">
          <div>
            <Title order={1} className="mb-1 text-slate-100">
              Employee Hierarchy
            </Title>
            <Text c="dimmed" size="sm" className="text-slate-400">
              Create positions and view your organization structure in tree mode.
            </Text>
          </div>
          <Group>
            <Link href="/create">
              <Button leftSection={<IconPlus size={18} />} color="teal">
                Add Position
              </Button>
            </Link>
            <Link href="/positions">
              <Button variant="light" leftSection={<IconHierarchy2 size={18} />} color="teal" className="text-teal-200">
                View Tree
              </Button>
            </Link>
          </Group>
        </Group>

        <Box className="overflow-visible rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] shadow-xl">
          <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-3">
            <div className="lg:col-span-1" style={{ overflow: 'visible' }}>
              <PositionForm onSuccess={() => setTreeKey((k) => k + 1)} />
            </div>
            <div className="lg:col-span-2 border-t border-[var(--app-border)] pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <PositionTree key={treeKey} showAddButton />
            </div>
          </div>
        </Box>
      </div>
    </Box>
  );
}