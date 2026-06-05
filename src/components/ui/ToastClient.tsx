'use client';

import { ToastProvider } from '@/components/ui/Toast';
import type { ReactNode } from 'react';

export function ToastContainer() {
  return <ToastProvider>{null}</ToastProvider>;
}
