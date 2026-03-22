// src/app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import { ColorSchemeScript, MantineProvider } from '@mantine/core';
import { theme } from '@/theme';
import Providers from '@/app/providers';
import { AppNav } from '@/components/navigation/AppNav';

export const metadata: Metadata = {
  title: "Perago Information System",
  description: "Manage organizational structure and positions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
      </head>
      <body suppressHydrationWarning>
        <MantineProvider theme={theme} defaultColorScheme="dark">
          <Providers>
            <header className="sticky top-0 z-50 h-14 border-b border-[var(--app-border)] bg-[var(--app-surface)] shadow-lg">
              <AppNav />
            </header>
            <main>{children}</main>
          </Providers>
        </MantineProvider>
      </body>
    </html>
  );
}