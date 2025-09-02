"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Pencil, View } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface IOrderItem {
  productId: string;
  qty: number;
  price: number;
  image?: string;
  productName: string;
}

interface IAddress {
  fullName: string;
  street: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

interface Order {
  _id: string;
  customerName: string;
  address: IAddress;
  userId: string;
  items: IOrderItem[];
  total: number;
  paymentMethod: "card" | "cod";
  paymentDetails?: {
    cardNumber?: string;
    expiryDate?: string;
    cvv?: string;
  };
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
}

const statusColor: Record<
  OrderStatus,
  "outline" | "default" | "destructive" | "secondary"
> = {
  pending: "outline",
  processing: "default",
  shipped: "default",
  delivered: "secondary",
  cancelled: "destructive",
};

export default function OrdersPage() {
  const { status, data: session } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus>("pending");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/");
    }
  }, [status, router]);

  const fetchAllOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/orders/getallorders");
      const data = await response.json();

      if (!data?.success) {
        toast.error(data?.message || "Failed to fetch orders");
      } else {
        setOrders(data.orders);
      }
    } catch {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const updateOrder = async (orderId: string, status: OrderStatus) => {
    try {
      const response = await fetch("/api/orders/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, updateData: { status } }),
      });

      const data = await response.json();

      if (!data?.success) {
        toast.error(data?.error || "Failed to update order");
      } else {
        toast.success("Order updated successfully!");
        setOpen(false);
        fetchAllOrders();
      }
    } catch {
      toast.error("Something went wrong while updating order");
    }
  };

  useEffect(() => {
    if (session) {
      fetchAllOrders();
    }
  }, [session]);

  return (
    <div className="p-6 space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb className="text-sm">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/orders">Orders</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-semibold leading-[26px] mt-4">All Orders</h1>

      {/* Loading State */}
      {loading && <p className="text-muted-foreground">Loading orders...</p>}

      {/* Empty State */}
      {!loading && orders.length === 0 && (
        <p className="text-muted-foreground">No orders found</p>
      )}

      {/* Orders grid */}
      {!loading && orders.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {orders.map((order) => (
            <Card
              key={order._id}
              className="border-muted !drop-shadow-none !shadow-none"
            >
              <CardContent className="p-2 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Order ID</p>
                    <p className="font-semibold">{order._id}</p>
                  </div>
                  <Badge variant={statusColor[order.status]}>
                    {order.status.charAt(0).toUpperCase() +
                      order.status.slice(1)}
                  </Badge>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Customer</p>
                  <p className="font-medium">{order.customerName}</p>
                </div>

                <div className="text-sm text-muted-foreground">
                  <p>
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Items</p>
                  <ul className="text-sm list-disc list-inside">
                    {order.items.map((item, index) => (
                      <li key={index}>
                        {item.productName} × {item.qty} - $
                        {item.price.toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="text-lg font-semibold">
                    ${order.total.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center justify-between pr-[10px]">
                  <p className="text-sm p-2 bg-black rounded-md text-white font-medium">Confirmed.</p>

                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Pencil className="cursor-pointer" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem
                        onClick={() => {
                          setSelectedOrder(order);
                          setNewStatus(order.status);
                          setOpen(true);
                        }}
                      >
                        Edit Status
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Modal for editing status */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Order Status</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm">Order ID: {selectedOrder?._id}</p>
            <Select
              value={newStatus}
              onValueChange={(val) => setNewStatus(val as OrderStatus)}
            >
              <SelectTrigger className="w-full cursor-pointer border border-gray-400">
                <SelectValue placeholder="Select new status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter className="flex items-center flex-row w-full justify-between">
            <Button
              variant="secondary"
              className="!cursor-pointer"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-black text-white hover:bg-black/90 cursor-pointer"
              onClick={() =>
                selectedOrder && updateOrder(selectedOrder._id, newStatus)
              }
            >
              Yes, Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
