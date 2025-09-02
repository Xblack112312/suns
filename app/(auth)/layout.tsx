"use client"
import { Toaster } from '@/components/ui/sonner'
import ReduxProvider from '@/store/Provider'
import { SessionProvider } from 'next-auth/react'
import React from 'react'

const Layout = ({ children } : { children: React.ReactNode }) => {
  return (
    <section>
      <SessionProvider>
        <ReduxProvider>
        <Toaster />
        {children}
        </ReduxProvider>
      </SessionProvider>
    </section>
  )
}

export default Layout