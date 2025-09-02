"use client";
import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import Sidebar from "@/components/Sidebar";
import { ArrowUpDown, LogOut } from "lucide-react";
import Link from "next/link";
import { adminSideBarLinks } from "@/constants";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

const MobileSidebar = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) => {

    const pathname = usePathname();
    const { data: session } = useSession()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="p-0 w-[280px]">
        <SheetHeader>
          <SheetTitle className="sr-only">Navigation Sidebar</SheetTitle>
        </SheetHeader>
        <aside>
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

      {/* Sign out */}
      <footer className="p-5 absolute bottom-0">
        <button className=" cursor-pointer w-[200px] flex items-center justify-center gap-2 bg-red-100 text-red-500 hover:bg-red-200 transition rounded-md py-3 text-sm font-medium">
          <LogOut size={18} />
          Sign Out
        </button>
      </footer>
        </aside>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;
