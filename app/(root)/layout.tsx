"use client";
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ReduxProvider from '@/store/Provider';
import { SessionProvider } from 'next-auth/react';
import React from 'react'
import { Toaster } from 'sonner';

const Layout = ({ children } : { children: React.ReactNode }) => {
  return (
    <div>
      <SessionProvider>
        <ReduxProvider>
        <Navbar />
        <Toaster />
        {children}
        <Footer />
        </ReduxProvider>
      </SessionProvider>
    </div>
  )
}

export default Layout