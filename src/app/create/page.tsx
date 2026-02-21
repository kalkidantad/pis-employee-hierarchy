'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Box, Title, Text, Button, Group, Alert } from '@mantine/core';
import { IconArrowLeft, IconHierarchy2 } from '@tabler/icons-react';
import PositionForm from '@/components/PositionForm';

export default function CreatePositionPage() {
  const [justCreated, setJustCreated] = useState(false);

  return (
    <Box className="min-h-[calc(100vh-56px)] bg-[var(--app-bg)]">
      <div className="container mx-auto max-w-lg px-4 py-8">
        <Group justify="space-between" align="center" mb="xl">
          <Link href="/">
            <Button
              variant="subtle"
              color="teal"
              leftSection={<IconArrowLeft size={18} />}
              className="text-teal-300 hover:bg-teal-500/20"
            >
              Back to Home
            </Button>
          </Link>
        </Group>
        <Box mb="xl">
          <Title order={1} className="mb-1 text-slate-100">
            Add New Position
          </Title>
          <Text c="dimmed" size="sm" className="text-slate-400">
            Create a new role in your organization. Set a parent for a child position (e.g. CFO under CEO).
          </Text>
        </Box>
        {justCreated && (
          <Alert color="teal" title="Position created" className="mb-4 border-teal-500/30 bg-teal-500/10">
            <Group mt="xs">
              <Link href="/positions">
                <Button leftSection={<IconHierarchy2 size={18} />} color="teal" size="sm">
                  View in tree
                </Button>
              </Link>
              <Button variant="subtle" color="gray" size="sm" onClick={() => setJustCreated(false)}>
                Add another
              </Button>
            </Group>
          </Alert>
        )}
        <Box className="rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 shadow-xl" style={{ overflow: 'visible' }}>
          <PositionForm onSuccess={() => setJustCreated(true)} />
        </Box>
      </div>
    </Box>
  );
}
