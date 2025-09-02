"use client";
import { Toaster } from '@/components/ui/sonner';
import ReduxProvider from '@/store/Provider';
import { SessionProvider } from 'next-auth/react';
import React, { Suspense } from 'react'

const Layout = ({ children } : { children: React.ReactNode }) => {
  return (
    <div>
        <SessionProvider>
          <ReduxProvider>
            <Toaster />
            {children}
          </ReduxProvider>
        </SessionProvider>
    </div>
  )
}

export default Layout