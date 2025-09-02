"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Loader2, Plus } from "lucide-react";

interface Address {
  _id: string;
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

const Page = () => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const res = await fetch("/api/address/list");
        const data = await res.json();
        if (data.success) setAddresses(data.addresses);
      } catch (error) {
        console.error("Error fetching addresses:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAddresses();
  }, []);

  return (
    <section className="flex flex-col gap-6 w-full p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-3xl font-bold text-black">My Addresses</h3>
          <p className="tracking-wide text-sm text-gray-600">
            Manage your delivery addresses for faster checkout.
          </p>
        </div>
        <button
          onClick={() => router.push("/add-new-address")}
          className="bg-black cursor-pointer text-white px-5 py-2 rounded-md flex items-center gap-2 text-sm font-medium"
        >
          <Plus size={16} />
          Add Address
        </button>
      </div>

      <div className="border-t border-gray-300" />

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center py-10">
          <Loader2 className="animate-spin text-gray-600" size={32} />
        </div>
      ) : addresses.length === 0 ? (
        // Empty State
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-gray-500 text-lg">No addresses found.</p>
          <button
            onClick={() => router.push("/add-new-address")}
            className="mt-6 bg-black text-white px-6 py-3 rounded-md text-sm font-medium"
          >
            Add Your First Address
          </button>
        </div>
      ) : (
        // Address List
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {addresses.map((address) => (
            <div
              key={address._id}
              className="bg-white rounded-xl border border-gray-300 p-6 flex flex-col gap-4"
            >
              {/* Header */}
              <h4 className="text-lg font-semibold text-black">
                {address.fullName}
              </h4>

              {/* Address Block */}
              <div className="space-y-1 text-gray-700 text-sm leading-relaxed">
                <p>{address.street}</p>
                <p>
                  {address.city}, {address.state} {address.postalCode}
                </p>
                <p>{address.country}</p>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200" />

              {/* Footer */}
              <p className="text-xs text-gray-500">
                Saved for checkout and delivery
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Page;
