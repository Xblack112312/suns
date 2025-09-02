"use client";

import { Menu, User } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import React from "react";

const AdminNavbar = ({
  title = "Dashboard",
  toggleSidebar,
}: {
  title?: string;
  toggleSidebar: () => void;
}) => {
  const { data: session } = useSession();

  return (
    <header
      className="w-full h-20 border-b border-black/10 bg-white px-6 flex items-center justify-between"
      aria-label="Admin header"
    >
      {/* Left: Title & Toggle */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="md:hidden text-black/50 hover:text-black transition"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold text-black">{title}</h1>
      </div>

      {/* Right: User Info */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-black/70 font-medium hidden md:block truncate max-w-[120px]">
          {session?.user?.name || "Guest"}
        </span>

        {session?.user?.image ? (
          <Image
            src={session.user.image}
            alt="User Avatar"
            width={36}
            height={36}
            className="rounded-full object-cover"
          />
        ) : (
          <div className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center text-sm">
            <User size={18} />
          </div>
        )}
      </div>
    </header>
  );
};

export default AdminNavbar;
