"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Minus,
  Plus,
  Star,
  Truck,
  ShieldCheck,
  Check,
  Brush,
  Grid2x2,
  Earth,
  LockKeyhole,
  Handshake,
  LoaderCircle,
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReduxProvider from "@/store/Provider";
import AddToCartButton from "@/components/AddToCartButton";
import { toast } from "sonner";
import { useParams } from "next/navigation";

export default function ProductPage() {
  const [Product, setProduct] = useState<null | any>(null);
  const [Products, setProducts] = useState([]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [Loading, setLoading] = useState(true);
  const { _id } = useParams();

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
      toast("Error loading product list");
    }
  };

  const GetProduct = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/admin/products/getone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: _id }),
      });

      const data = await response.json();

      if (data?.success) {
        setProduct(data?.product);
        setSelectedSize(data?.product?.sizes?.[0] || null);
      } else {
        toast(data?.message || "Failed to fetch product.");
      }
    } catch (error) {
      toast("Error fetching product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetProduct();
  }, [_id]);

  useEffect(() => {
    FetchProducts();
  }, []);

  const changeQty = (delta: number) => {
    setQty((q) => Math.max(1, q + delta));
  };

  // Optional debug log toggle
  useEffect(() => {
    // console.log("Single Product:", Product);
    // console.log("All Products:", Products);
  }, [Product, Products]);

  if (Loading || !Product) {
    return (
      <div className="h-screen flex flex-col justify-center items-center bg-neutral-50 text-center text-gray-700">
        <div className="flex items-center flex-row gap-2">
          <LoaderCircle size={29} className="animate-spin transition-all ease-in-out duration-500" />
          <p className="text-xl font-semibold">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <ReduxProvider>
      <section>
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-24">
          {/* Top grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div className="relative w-full aspect-square">
              <Image
                src={Product.image ?? "/fallback.png"}
                alt={Product.title ?? "Product image"}
                fill
                sizes="100vw"
                className="object-contain rounded-xl"
              />
            </div>

            <div>
              <h1 className="text-4xl mt-9 font-bold mb-4 tracking-tight">
                {Product.title}
              </h1>

              <div className="flex items-center gap-2 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-500 fill-yellow-500"
                  />
                ))}
                <span className="text-sm text-gray-500">(128 reviews)</span>
              </div>

              <p className="text-2xl font-semibold text-gray-900 mb-3">
                ${Product.price}
              </p>

              <p className="text-gray-600 leading-relaxed mb-6">
                {Product.description}
              </p>

              {Product?.sizes?.length > 0 && selectedSize && (
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2">Available Sizes</p>
                  <div className="flex gap-2 flex-wrap">
                    {Product.sizes.map((size: string) => {
                      const active = size === selectedSize;
                      return (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1 rounded-lg border transition ${
                            active
                              ? "bg-black text-white"
                              : "bg-neutral-100 text-gray-700 hover:bg-neutral-200"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mb-6 flex items-center gap-4">
                <p className="text-sm text-gray-500">Quantity</p>
                <div className="flex items-center rounded-full border bg-neutral-100">
                  <button
                    className="p-2 disabled:opacity-40 cursor-pointer"
                    onClick={() => changeQty(-1)}
                    disabled={qty === 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 min-w-[2ch] text-center">{qty}</span>
                  <button className="p-2 cursor-pointer" onClick={() => changeQty(1)}>
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 mb-8">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5" /> Free Shipping
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" /> 1‑Year Warranty
                </div>
              </div>

              <AddToCartButton product={Product} qty={qty} />
            </div>
          </div>

          {/* Features */}
          <section className="mt-20">
            <h2 className="text-2xl font-semibold mb-4">Product Features</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-disc list-inside text-gray-700 text-sm">
              <li className="bg-neutral-50 flex items-center gap-2 justify-start p-3 rounded-md w-max text-black">
                <Check size={18} /> High‑quality, durable materials
              </li>
              <li className="bg-neutral-50 flex items-center gap-2 justify-start p-3 rounded-md w-max text-black">
                <Brush size={18} /> Modern, sleek design
              </li>
              <li className="bg-neutral-50 flex items-center gap-2 justify-start p-3 rounded-md w-max text-black">
                <Grid2x2 size={18} /> Multiple size options
              </li>
              <li className="bg-neutral-50 flex items-center gap-2 justify-start p-3 rounded-md w-max text-black">
                <Earth size={18} /> Eco‑friendly production
              </li>
              <li className="bg-neutral-50 flex items-center gap-2 justify-start p-3 rounded-md w-max text-black">
                <LockKeyhole size={18} /> Fast, secure checkout
              </li>
              <li className="bg-neutral-50 flex items-center gap-4 justify-start p-3 rounded-md w-max text-black">
                <Handshake size={18} /> Trusted by 1 000+ customers
                <Image
                  src="/images/group_profiles.png"
                  width={60}
                  height={60}
                  loading="lazy"
                  alt="group of people"
                />
              </li>
            </ul>
          </section>

          {/* Suggested products */}
          <section className="mt-24">
            <h2 className="text-2xl font-semibold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {Products.slice(0, 5).map((item: any) => (
                <div key={item?._id} className="flex items-center gap-4 flex-row">
                  <ProductCard
                    isAdmin={false}
                    image={item?.image}
                    _id={item?._id}
                    price={item?.price}
                    title={item?.title}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
        <Footer />
      </section>
    </ReduxProvider>
  );
}
