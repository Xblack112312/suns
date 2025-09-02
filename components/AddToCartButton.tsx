"use client";

import { useEffect, useState } from "react";
import { Product } from "@/interfaces";
import { useAppDispatch } from "@/store/store";
import { useSelector } from "react-redux";
import { increment, productQtySelector } from "@/store/cartSlice";

interface AddToCartButtonProps {
  product: Product;
  qty: number;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ product, qty }) => {
  const dispatch = useAppDispatch();

  // ✅ Always call hooks — do not wrap in conditionals
  const productId = product?._id ?? ""; // safe fallback
  const productQty = useSelector(productQtySelector(productId));
  const isInCart = productQty >= 1;

  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleClick = () => {
    if (qty > 0) {
      dispatch(increment({ product, qty }));
    }
  };

  if (!hasMounted || !product || !product._id) {
    return (
      <button
        disabled
        className="w-full py-3 text-lg font-medium rounded-md bg-gray-300 text-gray-500 cursor-not-allowed"
      >
        Loading...
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={qty === 0 || isInCart}
      className={`w-full py-3 text-lg disabled:bg-black/60 disabled:cursor-not-allowed cursor-pointer font-medium rounded-md bg-black text-white hover:bg-black/80 transition
        ${qty === 0 ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      {isInCart ? "In Cart." : "Add to Bag."}
    </button>
  );
};

export default AddToCartButton;
