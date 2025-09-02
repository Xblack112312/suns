"use client";

import { ReactNode, useState } from "react";
import { SessionProvider } from "next-auth/react";
import MobileSidebar from "@/components/MobileSidebar";
import AdminNavbar from "@/components/AdminHeader";
import Sidebar from "@/components/Sidebar"; // ✅ moved here
import { Toaster } from "@/components/ui/sonner";

export default function AdminClientLayout({
  children,
  session,
}: {
  children: ReactNode;
  session: any;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <SessionProvider session={session}>
      <div className="flex min-h-screen">
        <div className="hidden md:block">
          <Sidebar />
        </div>
        <MobileSidebar open={isSidebarOpen} setOpen={setIsSidebarOpen} />

        <div className="flex flex-col flex-1">
          <AdminNavbar
            title="Dashboard"
            toggleSidebar={() => setIsSidebarOpen(true)}
          />
          <Toaster />
          <main className="p-6">{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
