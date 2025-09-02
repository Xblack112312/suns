"use client";
import { ShoppingBasket, User } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { cartItemsSelector, totalCartItemSelector } from "@/store/cartSlice";
import { useAppSelector } from "@/store/store";

const Navbar = () => {
  
  const router = useRouter();

  const { data: session } = useSession();

  const cart = useAppSelector(cartItemsSelector);

  console.log(cart);
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = useAppSelector(totalCartItemSelector);
  
  return (
    <nav className="navbar">
      <h2
        onClick={() => router.replace("/")}
        className="text-3xl font-serif cursor-pointer text-black"
      >
        Suns.
      </h2>

      <div className="flex flex-row items-center gap-2  ">
        <Link className="cursor-pointer relative" href={"/cart"}>
          <ShoppingBasket size={30} />
          {mounted && cartCount > 0 && (
            <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[9px]">
              {cartCount}
            </p>
          )}
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger>
            <User size={30} className="cursor-pointer !focus:border-none" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="font-sans w-52 mr-10 mt-3">
            <DropdownMenuLabel>{session?.user?.name ?? ""}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => router.replace("/my-account")}
              className="!cursor-pointer font-sans"
            >
              Home
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.replace("/my-account")}
              className="!cursor-pointer font-sans"
            >
              My Account
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.replace("/my-orders")}
              className="!cursor-pointer font-sans"
            >
              My Orders
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.replace("/my-addresses")}
              className="!cursor-pointer font-sans"
            >
              My Addresses
            </DropdownMenuItem>
            {session?.user?.role === "admin" && (
            <DropdownMenuItem
              onClick={() => router.replace("/dashboard")}
              className="!cursor-pointer font-sans"
            >
              Dashboard
            </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => signOut({ redirect: true, callbackUrl: "/sign-in" })} className="!cursor-pointer font-sans">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default Navbar;