"use client";

import { LoaderCircle } from "lucide-react";
import React from "react";

interface Product {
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

const getStatus = (qty: number) => {
  if (qty > 10) return "Available";
  if (qty > 0) return "Low Stock";
  return "Out of Stock";
};

const getStatusClasses = (status: string) => {
  switch (status) {
    case "Available":
      return "text-green-600 bg-green-100";
    case "Out of Stock":
      return "text-red-600 bg-red-100";
    case "Low Stock":
      return "text-yellow-600 bg-yellow-100";
    default:
      return "";
  }
};

export default function ProductsTable({
  Products,
  Loading,
}: {
  Products: Product[];
  Loading: boolean;
}) {
  if (Loading) {
    return (
      <div className="w-full flex items-center gap-2 justify-start p-8">
        <LoaderCircle size={24} className="text-gray-500 animate-spin" />
        <p className="text-gray-500">Loading products...</p>
      </div>
    );
  }

  if (!Products || Products.length === 0) {
    return (
      <div className="w-full flex items-center justify-center p-8">
        <p className="text-gray-500">No products found</p>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-6">
      {/* ✅ Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left border-b">
              <th className="py-3 px-2 w-[120px]">ID</th>
              <th className="py-3 px-2">Product Name</th>
              <th className="py-3 px-2">Category</th>
              <th className="py-3 px-2">Price</th>
              <th className="py-3 px-2">Stock</th>
              <th className="py-3 px-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {Products.map((product) => {
              const status = getStatus(product.qty);
              return (
                <tr key={product._id} className="border-b">
                  <td className="py-4 px-2 font-mono font-medium">
                    {product._id.slice(0, 8)}
                  </td>
                  <td className="py-4 px-2">{product.title}</td>
                  <td className="py-4 px-2">{product.category}</td>
                  <td className="py-4 px-2">${product.price.toFixed(2)}</td>
                  <td className="py-4 px-2">{product.qty}</td>
                  <td className="py-4 px-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusClasses(
                        status
                      )}`}
                    >
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ✅ Mobile Cards */}
      <div className="md:hidden space-y-4 mt-6">
        {Products.map((product) => {
          const status = getStatus(product.qty);
          return (
            <div
              key={product._id}
              className="bg-white border border-gray-200 shadow-sm rounded-lg p-4 space-y-2"
            >
              <div className="text-sm text-gray-500">
                <span className="font-semibold">ID:</span>{" "}
                <span className="font-mono">{product._id}</span>
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-semibold">Name:</span> {product.title}
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-semibold">Category:</span>{" "}
                {product.category}
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-semibold">Price:</span> $
                {product.price.toFixed(2)}
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-semibold">Stock:</span> {product.qty}
              </div>
              <div>
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusClasses(
                    status
                  )}`}
                >
                  {status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
