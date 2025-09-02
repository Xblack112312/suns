"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import React from "react";
import {
  LogOut,
  User,
  Package,
  Truck,
} from "lucide-react";
import { usePathname } from "next/navigation";

const menuItems = [
  { name: "My Account", href: "/my-account", icon: <User size={18} /> },
  { name: "My Orders", href: "/my-orders", icon: <Package size={18} /> },
  { name: "My Addresses", href: "/my-addresses", icon: <Truck size={18} /> },
];

const AccountSidebar = () => {
  const { data: session } = useSession();
  const path = usePathname();
  const userInitial = session?.user?.name?.[0]?.toUpperCase() || "G";

  return (
    <aside className="w-full md:w-64 bg-white rounded-2xl p-6">
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-lg font-semibold text-gray-600 shadow-inner">
          {userInitial}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900">My Profile</h2>
          <p className="text-sm text-gray-500">{session?.user?.name || "Guest User"}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1">
        {menuItems.map((item) => {
          const isActive = path === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                isActive
                  ? "bg-gray-300 text-black font-medium"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span className={`${isActive ? "text-black" : "text-gray-500"}`}>
                {item.icon}
              </span>
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Divider */}
      <hr className="my-6 border-gray-200" />

      {/* Logout */}
      <button
        onClick={() => signOut({ redirect: true, callbackUrl: "/sign-in" })}
        className="flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded-xl text-red-500 hover:bg-red-50 transition-colors w-full text-left"
      >
        <LogOut size={18} />
        <span className="text-sm font-medium">Logout</span>
      </button>
    </aside>
  );
};

export default AccountSidebar;
