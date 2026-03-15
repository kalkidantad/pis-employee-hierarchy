'use client';

import { usePathname } from 'next/navigation';
import { Group, Text } from '@mantine/core';
import { IconHierarchy2, IconPlus, IconHome } from '@tabler/icons-react';
import { NavLink } from './Link';

const navItems = [
  { href: '/', label: 'Home', icon: IconHome },
  { href: '/create', label: 'Create Position', icon: IconPlus },
  { href: '/positions', label: 'View Positions', icon: IconHierarchy2 },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full items-center justify-between px-4">
      <Group gap="xs">
        <IconHierarchy2 size={28} stroke={1.5} className="text-teal-400" />
        <Text fw={700} size="lg" className="text-slate-100">
          Position Information System
        </Text>
      </Group>
      <nav className="flex items-center gap-0">
        {navItems.map(({ href, label, icon: Icon }) => (
          <NavLink key={href} href={href} active={pathname === href} className="flex items-center gap-2 px-4 py-3">
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
