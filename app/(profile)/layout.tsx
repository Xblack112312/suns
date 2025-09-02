"use client";

import AccountSidebar from "@/components/AccountSidebar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import ReduxProvider from "@/store/Provider";
import { SessionProvider } from "next-auth/react";
import React, { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <SessionProvider>
      <ReduxProvider>
    <Navbar />
      <section className="min-h-screen mt-32 bg-neutral-50 flex items-start justify-center px-4 py-8">
        <div className="w-full max-w-6xl flex flex-col md:flex-row gap-6">
          <AccountSidebar />
          <main className="flex-1 bg-white rounded-xl p-6">
            <Toaster />
            {children}
          </main>
        </div>
      </section>
      <Footer />
      </ReduxProvider>
    </SessionProvider>
  );
};

export default Layout;
