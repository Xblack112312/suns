"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import ProductCard from "./ProductCard";

interface Product {
  _id: string;
  title: string;
  price: number;
  image: string;
}

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setindex] = useState(3)

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/admin/products/list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ VerificationCode: "252525" }),
      });

      const data = await response.json();

      if (data?.success) {
        setProducts(data.products || []);
      } else {
        toast("Failed to load products");
      }
    } catch (error) {
      console.error(error);
      toast("Error fetching products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section id="products" className="flex flex-col md:flex-row gap-10 px-6 lg:px-20 mb-3 py-10 bg-white">
      {/* Products Section */}
      <div className="flex flex-col flex-1 gap-y-6">
        <h2 className=" text-3xl font-serif leading-[30px] text-[#111111]">
          Popular Products
        </h2>

        {loading ? (
          <p className="text-gray-500">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-gray-500 italic">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 pr-3 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, index).map((item) => (
              <ProductCard
                key={item._id}
                isAdmin={false}
                price={item.price}
                _id={item._id}
                title={item.title}
                image={item.image}
              />
            ))}
          </div>
        )}
      <button onClick={() => {
        setindex(products.length)

        if (index === products?.length) {
          setindex(3)
        }
      }} className="w-[165px] border border-solid border-black p-2 mx-auto transition-all hover:bg-black hover:text-white cursor-pointer">{index === 3 ? "Show More" : "Show Less"}</button>
      </div>
    </section>
  );
};

export default ProductList;
