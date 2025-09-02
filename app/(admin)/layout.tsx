import { ReactNode } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import ReduxProvider from "@/store/Provider";
import AdminClientLayout from "./AdminClientLayout";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "admin") {
    redirect("/not-found");
  }

  return (
    <ReduxProvider>
      {/* ✅ Now Sidebar will be rendered inside SessionProvider */}
      <AdminClientLayout session={session}>{children}</AdminClientLayout>
    </ReduxProvider>
  );
}
