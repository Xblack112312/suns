"use client";
import { adminSideBarLinks } from "@/constants";
import { ArrowUpDown, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const Sidebar = ({ className = "" }: { className?: string }) => {
  const pathname = usePathname();
  const { data: session } = useSession();

  const [open, setOpen] = useState(false);

  return (
    <aside
      className={`flex flex-col justify-between bg-white w-[290px] h-screen ${className}`}
    >
      {/* Sign out confirmation dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-xl">
          <DialogHeader>
            <DialogTitle className="text-center text-xl font-semibold">
              Are you absolutely sure?
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-black/70">
              You&apos;ll lose access to this account, but you can always log in
              again.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex !flex-col items-start gap-2">
            <button
              className="w-full cursor-pointer bg-red-500 text-white font-medium p-2 transition hover:bg-red-500/90 rounded-lg"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              Sign Out
            </button>
            <button
              className="w-full cursor-pointer bg-gray-100/20 p-2 rounded-lg transition ease-in-out hover:bg-gray-100/25 font-medium text-black"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Header */}
      <nav className="flex items-center p-6 gap-4 border-b border-black/10">
        <div className="p-4 bg-black text-white rounded-2xl flex items-center justify-center font-bold text-lg">
          Inc.
        </div>
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col">
            <p className="text-black text-lg font-semibold">Team</p>
            <span className="text-black/50 text-sm truncate max-w-[120px]">
              {session?.user?.name || "Guest"}
            </span>
          </div>
          <ArrowUpDown size={16} className="text-black/40 cursor-pointer" />
        </div>
      </nav>

      {/* Links */}
      <div className="flex flex-col px-6 py-4 gap-2 flex-grow overflow-y-auto">
        {adminSideBarLinks.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={index}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-black text-white drop-shadow-md"
                  : "text-black/60 hover:bg-black/5"
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Sign out button */}
      <footer className="px-6 py-5">
        <button
          onClick={() => setOpen(true)}
          className="w-full flex items-center justify-center gap-2 bg-red-100 text-red-500 hover:bg-red-200 transition rounded-xl py-3 text-sm font-medium"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </footer>
    </aside>
  );
};

export default Sidebar;
