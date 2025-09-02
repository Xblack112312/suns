"use client";
import React, { useEffect, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import StatsCard from "@/components/StatusCard";
import Transactions from "@/components/Transacations";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface Products {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  subCategory?: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
  qty: number;
  sizes: string[];
}

const Page = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [Products, setProducts] = useState<Products[]>([]);
  const [Users, setUsers] = useState<Products[]>([]);
  const [Orders, setOrders] = useState<Products[]>([]);

  const fetchAllOrders = async () => {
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
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users/list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminCode: "252525" }),
      });
      const data = await res.json();
      if (data?.success) {
        setUsers(data?.users || []);
      } else {
        toast.error(data?.message || "Failed to fetch users");
      }
    } catch (error) {
      toast.error("Error fetching users");
    }
  };

  useEffect(() => {
    if (session) {
      fetchAllOrders();
    }
  }, [session]);

  const [TableLoading, setTableLoading] = useState(false);

  // Redirect if user is not admin
  useEffect(() => {
    if (status === "loading") return; // wait until session is fetched

    if (session?.user?.role !== "admin") {
      router.replace("/not-found");
    }
  }, [session, status, router]);

  // While loading session → show nothing or a spinner
  if (status === "loading") {
    return <div className="p-4">Loading...</div>;
  }

  // If not admin → block rendering
  if (session?.user?.role !== "admin") {
    return null;
  }

  const FetchProducts = async () => {
    try {
      setTableLoading(true);

      const response = await fetch("/api/admin/products/list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ VerificationCode: "252525" }),
      });

      const results = await response.json();

      if (results?.success) {
        setProducts(results?.products);
        setTableLoading(false);
      } else {
        toast.error(results?.message);
        setTableLoading(false);
      }
    } catch (error) {
      console.log(error);
      toast.error(error as string);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    FetchProducts();
  }, [setTableLoading]);

  return (
    <div className="flex flex-col items-start">
      <Breadcrumb className="text-sm">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="text-3xl font-semibold leading-[26px] mt-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-5">
        <StatsCard
          headerTitle="Total Users"
          total={Users.length}
          isDecrement={Users.length === 0}
          percentage={Users.length}
        />
        <StatsCard
          headerTitle="Total Products"
          total={Products.length}
          isDecrement={Products.length === 0}
          percentage={Products.length}
        />
        <StatsCard
          headerTitle="Total Order"
          total={Orders.length}
          isDecrement={Orders.length === 0}
          percentage={Orders.length}
        />
      </div>
      <h2 className="text-2xl font-medium mt-4 leading-[24px]">
        All Transactions
      </h2>
      <section className="w-full">
        <Transactions Products={Products} Loading={TableLoading} />
      </section>
    </div>
  );
};

export default Page;
