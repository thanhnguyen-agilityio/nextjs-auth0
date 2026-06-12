'use client';

import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <Theme accentColor="indigo" grayColor="slate" radius="medium">
      {children}
    </Theme>
  );
}
