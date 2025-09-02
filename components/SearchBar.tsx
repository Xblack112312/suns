"use client";
import React, { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import Image from "next/image";
import { toast } from "sonner";
import Link from "next/link";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  subCategory: string;
  sizes: string[];
  date: number;
  bestseller: boolean;
};

const SearchBar = () => {
  const [Products, setProducts] = useState<Product[]>([]);

  const FetchProducts = async () => {
    try {
      const response = await fetch("/api/admin/products/list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ VerificationCode: "252525" }),
      });

      const data = await response.json();

      if (data?.success) {
        setProducts(data?.products);
      }
    } catch (error) {
      console.log(error);
      toast(error as string);
    }
  };

  useEffect(() => {
    FetchProducts();
  }, []);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof Products>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (text: string) => {
    setLoading(true);
    if (query === "") {
      setShowDropdown(false);
      setLoading(false);
    } else {
      setTimeout(() => {
        const filtered = Products.filter((product) =>
          product.title.toLowerCase().includes(text.toLowerCase())
        );
        setResults(filtered);
        setLoading(false);
        setShowDropdown(true);
        setActiveIndex(0);
      }, 500);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      if (results[activeIndex]) {
        router.push(`/products/${results[activeIndex]._id}`);
      } else if (query) {
        router.push(`/search?q=${encodeURIComponent(query)}`);
      }
    }
  };

  const pathname = usePathname();

  return (
    <section className="flex items-start md:items-center flex-col md:flex-row justify-between mt-20 w-full px-10 py-6">
      {/* Left: Search bar */}
      <div className="relative w-[290px] md:w-[400px]">
        <div className="flex items-center gap-2 p-3 border-b border-solid border-black">
          <input
            ref={inputRef}
            className="border-none outline-none font-medium text-[18px] w-full text-black"
            type="text"
            placeholder="What are you looking for?"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              handleSearch(e.target.value);
            }}
            onKeyDown={handleKeyDown}
          />
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-gray-500"></div>
          ) : (
            <button onClick={() => handleSearch(query)} className="cursor-pointer">
              <Search size={22} />
            </button>
          )}
        </div>

        {showDropdown && (
          <div className="absolute z-10 mt-2 bg-white shadow-lg rounded-lg w-full max-h-96 overflow-auto border border-gray-200">
            {results.length === 0 && !loading ? (
              <div className="p-4 text-center text-gray-500">No results found</div>
            ) : (
              results.map((item, index: number) => (
                <div
                  key={item._id}
                  className={clsx(
                    "px-4 py-3 hover:bg-neutral-100 cursor-pointer flex gap-4 items-center",
                    index === activeIndex && "bg-neutral-200"
                  )}
                  onMouseDown={() => router.push(`/products/${item._id}`)}
                >
                  <Image
                    width={60}
                    height={60}
                    loading="lazy"
                    src={item.image}
                    alt={item.title}
                    className="w-10 h-10 object-cover rounded"
                  />
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-gray-500">
                      {item.category} • {item.subCategory}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Right: Links */}
      <nav className="flex flex-row mt-6 md:mt-0 items-center gap-4 text-zinc-500">
        <Link href="/" className={`${pathname === "/" ? "!text-black" : ""}`}>Home</Link>
        <Link href="#products" className={`${pathname === "#products" ? "!text-black" : ""}`}>Products</Link>
        <Link href="/my-orders" className={`${pathname === "/my-orders" ? "!text-black" : ""}`}>My Orders</Link>
      </nav>
    </section>
  );
};

export default SearchBar;
