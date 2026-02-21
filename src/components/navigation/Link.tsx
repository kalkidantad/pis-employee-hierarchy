// src/components/navigation/Link.tsx
'use client';

import { ReactNode } from 'react';
import NextLink from 'next/link';

interface NavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  active?: boolean;
}

export function NavLink({ href, children, className, active = false }: NavLinkProps) {
  return (
    <NextLink
      href={href}
      className={`block rounded-lg p-3 transition-colors duration-200 ${
        active
          ? 'bg-teal-500/20 text-teal-300 font-medium'
          : 'text-slate-300 hover:bg-teal-500/10 hover:text-teal-200'
      } ${className ?? ''}`}
    >
      {children}
    </NextLink>
  );
}