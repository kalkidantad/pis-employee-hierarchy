// src/app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import { ColorSchemeScript, MantineProvider } from '@mantine/core';
import { theme } from '@/theme';
import Providers from '@/app/providers';
import { AppNav } from '@/components/navigation/AppNav';

export const metadata: Metadata = {
  title: "Employee Hierarchy System",
  description: "Manage organizational structure and positions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
        <title>Perago Information System</title>
      </head>
      <body>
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