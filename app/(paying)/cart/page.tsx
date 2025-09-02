"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  cartItemsSelector,
  decrement,
  increment,
  totalPriceSelector,
} from "@/store/cartSlice";

import { useAppDispatch, useAppSelector } from "@/store/store";
import { LoaderCircle, Minus, Plus, Search, Trash } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const CartPage = () => {
  const [loading, setLoading] = useState(true);
  const [hasMounted, setHasMounted] = useState(false);

  const cart = useAppSelector(cartItemsSelector);
  const total = useAppSelector(totalPriceSelector);
  const dispatch = useAppDispatch();

  const router = useRouter()

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!hasMounted) return null;

  return (
    <section>
      <Navbar />

      <div className="w-full max-w-7xl mx-auto mt-32 px-4 flex flex-col md:flex-row justify-between gap-6">
        {/* Cart Section */}
        <div className="flex flex-col w-full">
          <Breadcrumb className="text-sm font-medium">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>My Bag</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h3 className="text-3xl font-semibold text-black mt-4">
            My Bag ({cart.length})
          </h3>

          {loading ? (
            <div className="mx-auto pt-12 flex flex-col items-center gap-y-1">
              <p className="text-lg flex items-center gap-2 font-medium">
                <LoaderCircle size={24} className="animate-spin" /> Loading...
              </p>
              <span className="text-sm text-gray-500">Just a moment</span>
            </div>
          ) : cart.length === 0 ? (
            <div className="text-gray-500 mt-6">Your cart is empty.</div>
          ) : (
            <Table className="mt-6">
              <TableCaption>Your Cart Items</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">Product</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead className="text-right">Subtotal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cart.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      {item?.product?.image ? (
                        <Image
                          src={item.product.image}
                          alt={`Image ${item?.product?.title || "Product"}`}
                          width={80}
                          height={80}
                          className="rounded-md object-cover"
                        />
                      ) : (
                        <div className="w-[80px] h-[80px] bg-gray-200 animate-pulse rounded-md" />
                      )}
                    </TableCell>
                    <TableCell>{item.product.title}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 bg-white rounded w-fit">
                        <button
                          onClick={() => dispatch(decrement(item.product))}
                           className="p-2 bg-black text-white cursor-pointer"
                        >
                          {item?.qty === 1 ? <Trash size={20} /> : 
                          <Minus size={20} />
                          }
                        </button>
                        <span className="w-6 text-center">{item.qty}</span>
                        <button
                          onClick={() =>
                            dispatch(
                              increment({ product: item.product, qty: 1 })
                            )
                          }
                          className="p-2 bg-black text-white cursor-pointer"
                        >
                          <Plus size={20} />
                        </button>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      ${(item.product.price * item.qty).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        {/* Order Summary */}
        <div className="w-full md:max-w-sm bg-gray-50 border border-gray-200 p-6 rounded-lg h-fit">
          <h4 className="text-lg font-semibold mb-4">Order Summary</h4>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-gray-600">Shipping</span>
            <span className="text-gray-600">Free</span>
          </div>
          <div className="border-t border-gray-300 pt-4 flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button onClick={()=>router.replace("/checkout")} className="bg-black text-white py-3  px-4 mt-3 cursor-pointer transition hover:bg-black/80 disabled:cursor-not-allowed disabled:bg-black/55 w-full " disabled={cart?.length === 0}>
            Checkout
          </button>

          <div className="flex items-center flex-row mt-3">
            <input className="w-full p-3 bg-white border border-solid border-black outline-none " type="text" placeholder="Copun Code." />
            <button className="p-3 bg-black cursor-pointer text-white"><Search /></button>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default CartPage;
