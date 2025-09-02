"use client";

import { GetTrueDate } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, MoreVertical, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductProps {
  title: string;
  image: string;
  _id: string;
  price: number;
  isAdmin?: boolean;
  createdAt?: string;
}

const ProductCard = ({
  title,
  image,
  _id,
  price,
  isAdmin = false,
  createdAt,
}: ProductProps) => {
  return (
    <div className="">
      <Link href={`/products/${_id}`} className="w-full h-full">
        <Image
          src={image}
          alt={`Product Image ${title}`}
          width={290}
          height={290}
          loading="lazy"
          className="w-full object-cover"
        />
      </Link>
      <div className="flex flex-col gap-2 p-4 bg-white">
        <div className="flex flex-col items-start mt-1 gap-y-2">
          <p className="text-xl">{title}</p>
          <p className="text-sm ">${price}.00</p>
          <Link className="text-zinc-600 text-lg transition hover:text-black" href={`/products/${_id}`}>See More Details</Link>
        </div>
        {createdAt && (
          <p className="text-xs text-gray-500">Added: {GetTrueDate(createdAt)}</p>
        )}
        <div className="flex justify-between items-center mt-2">
          {isAdmin && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="icon" variant="ghost">
                  <MoreVertical size={18} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem className="gap-2">
                  <Edit size={16} /> Edit Product
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
