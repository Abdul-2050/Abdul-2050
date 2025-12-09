'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import { CartProvider } from '@/contexts/CartContext';
import { UserProvider } from '@/contexts/UserContext';
import { MotionConfig } from 'framer-motion';

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
    <MotionConfig reducedMotion="user">
      <UserProvider>
        <CartProvider>{children}</CartProvider>
      </UserProvider>
    </MotionConfig>
  </ThemeProvider>
);
