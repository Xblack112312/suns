"use client";

import { JSX, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Loader2,
  MapPin,
  ShoppingBasket,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { addDays, format } from "date-fns";

type OrderItem = {
  productId: string;
  title: string;
  image?: string;
  price: number;
  qty: number;
};

type Order = {
  _id: string;
  items: OrderItem[];
  total: number;
  shippingFee?: number;
  tax?: number;
  address?: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod?: string;
  trackingUrl?: string;
  estimatedDelivery?: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
};

export default function MyOrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  useEffect(() => {
    if (status === "loading") return;
    if (!session) {
      router.push("/sign-in");
      return;
    }

    (async () => {
      try {
        const res = await fetch("/api/orders/get-all", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: session.user.id }),
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(data.orders || []);
        } else {
          console.error(data?.message || "Failed to fetch orders");
        }
      } catch (err) {
        console.error("Error fetching orders", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [session, status, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="animate-spin text-gray-500" size={28} />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <Package className="mx-auto text-gray-400" size={48} />
        <h2 className="mt-4 text-lg font-semibold">No orders yet</h2>
        <p className="mt-1 text-gray-600">
          When you place orders, they will appear here.
        </p>
        <button
          onClick={() => router.push("/")}
          className="mt-6 px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold mb-4">My Orders</h1>
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-lg border shadow-sm p-5 hover:shadow-md transition"
          >
            {/* Order Header */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3 text-lg font-medium">
                <ShoppingBasket size={27} />
                <p className="text-gray-700">OR-{order?._id.slice(0, 4)}</p>
              </div>
              <div
                className={`px-3 py-1 text-xs font-medium rounded-full flex items-center ${
                  order?.status === "pending"
                    ? "bg-orange-100 text-orange-600"
                    : ""
                } ${
                  order?.status === "processing"
                    ? "bg-blue-100 text-blue-600"
                    : ""
                } ${
                  order?.status === "shipped"
                    ? "bg-purple-100 text-purple-600"
                    : ""
                } ${
                  order?.status === "delivered"
                    ? "bg-green-100 text-green-600"
                    : ""
                } ${
                  order?.status === "cancelled" ? "bg-red-100 text-red-600" : ""
                }`}
              >
                {order?.status.charAt(0).toUpperCase() + order?.status.slice(1)}
              </div>
            </div>

            <div className="flex items-center flex-row justify-between mt-3">
              <p className="flex items-center gap-2 font-medium text-sm p-2 w-max border rounded-full">
                <Truck size={22} /> Suns, United States
              </p>

              <p className="flex items-center flex-row w-max border p-2 font-medium rounded-full text-sm ">
                Estimated{" "}
                {order?.estimatedDelivery
                  ? order.estimatedDelivery
                  : format(addDays(new Date(), 2), "PPP")}
              </p>

              <p className="flex items-center gap-2 font-medium text-sm p-2 w-max border rounded-full">
                <MapPin /> {order?.address?.city}, {order?.address?.country}
              </p>
            </div>

            {/* Order Items */}
            <div className="space-y-4 mt-5">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 items-center border-b pb-3"
                >
                  <div className="relative w-20 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={`Image ${idx}`}
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400">
                        <Package size={20} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p
                      onClick={() => router.push(`/product/${item.productId}`)}
                      className="text-sm font-medium text-gray-800 hover:underline cursor-pointer"
                    >
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-600">Qty: {item.qty}</p>
                    <p className="text-sm font-semibold">
                      {currency.format(item.price)}
                    </p>
                  </div>
                  <div className="text-sm font-bold">
                    {currency.format(item.price * item.qty)}
                  </div>
                </div>
              ))}
            </div>

            {/* Price Summary */}
            <div className="mt-6 flex">
              <div className="w-full bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">
                  Price Summary
                </h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{currency.format(order.total)}</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Total of all items before fees
                  </p>

                  {order.shippingFee !== undefined && (
                    <>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>{currency.format(order.shippingFee)}</span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Standard shipping fee
                      </p>
                    </>
                  )}

                  {order.tax !== undefined && (
                    <>
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>{currency.format(order.tax)}</span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Estimated sales tax
                      </p>
                    </>
                  )}
                </div>

                <div className="border-t border-gray-300 mt-4 pt-3 flex justify-between text-base font-bold text-black">
                  <span>Total</span>
                  <span>
                    {currency.format(
                      order.total + (order.shippingFee || 0) + (order.tax || 0)
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
