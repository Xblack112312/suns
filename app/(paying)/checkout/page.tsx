"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  CreditCard,
  HandCoins,
  Plus,
  Lock,
  Trash2,
  LoaderCircle,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import {
  cartItemsSelector,
  clearCart,
  removeFromCart,
} from "@/store/cartSlice";
import { useAppDispatch } from "@/store/store";
import { toast } from "sonner";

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
  const { data: session, status } = useSession();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [name, setName] = useState(session?.user?.name || "");
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cod" | "">(
    "cod"
  );

  const [CheckoutLoading, setCheckoutLoading] = useState(false);

  // Card details state
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const cartItems = useSelector(cartItemsSelector);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );
  const deliveryFee = subtotal > 0 ? 5.0 : 0;
  const total = subtotal + deliveryFee;

  useEffect(() => {
    if (cartItems.length === 0) {
      router.replace("/");
    }
  }, [cartItems, router]);

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const res = await fetch("/api/address/list");
        const data = await res.json();
        if (data.success) setAddresses(data.addresses);
      } catch (error) {
        console.error("Error fetching addresses:", error);
      }
    };
    fetchAddresses();
  }, []);

  useEffect(()=> {
    if (status === "unauthenticated") {
      router.replace("/sign-in")
    }
  }, [status, router])

  const handleAddressChange = (value: string) => {
    if (value === "add") {
      router.push("/add-new-address");
    } else {
      setSelectedAddressId(value);
    }
  };

  // Auto-format card number with spaces
  const handleCardNumberChange = (value: string) => {
    const raw = value.replace(/\D/g, ""); // remove non-digits
    const formatted = raw.replace(/(\d{4})(?=\d)/g, "$1 "); // insert spaces
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // remove non-digits

    if (value.length >= 3) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4);
    }

    setExpiryDate(value);
  };

  // Detect card type by first digit(s)
  const getCardLogo = () => {
    if (!cardNumber) return null;
    const firstDigit = cardNumber.trim()[0];
    if (firstDigit === "4") {
      return "/icons/visa.png"; // Replace with your Visa logo path
    } else if (firstDigit === "5") {
      return "/icons/mastercard.png"; // Replace with your MasterCard logo path
    } else if (firstDigit === "2") {
      return "/icons/meeza.png"; // Replace with your Meza logo path
    }
    return null;
  };

  // 🔹 Confirm Order Logic
  const HandleConfirmOrder = async () => {
    try {
      setCheckoutLoading(true);

      // check if the user has been select a address
      if (!selectedAddressId) {
        toast.error("Please Select an Address.");
        return;
      }

      //check if the user has been select a payment method
      if (!paymentMethod) {
        toast.error("Please Select a Payment Method");
        return;
      }

      const response = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          userId: session?.user?.id,
          addressId: selectedAddressId,
          items: cartItems.map((item) => ({
            productId: item.product._id,
            qty: item.qty,
            price: item.product.price,
            image: item?.product?.image,
            productName: item?.product?.title,
          })),
          total,
          paymentMethod,
          paymentDetails:
            paymentMethod === "card"
              ? { cardNumber, expiryDate, cvv }
              : undefined,
        }),
      });

      //get api response
      const results = await response.json();

      // check if the process get success or nope
      if (results?.success) {
        toast.success("Order Placed Successfully");
        dispatch(clearCart());
        setCheckoutLoading(false);
        router.replace("/my-orders");
      } else {
        setCheckoutLoading(false);
        toast.error(results?.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error as string);
    }
  };

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);
  if (!isMounted) return null;

  return (
    <div>
      <Navbar />
      <div className="w-full max-w-7xl mx-auto mt-32 px-4 flex flex-col md:flex-row justify-between gap-6">
        {/* Checkout Info */}
        <div>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/cart">My Bag</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Checkout</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h1 className="text-[24px] font-semibold leading-[42px]">Checkout</h1>
          <p className="text-sm text-zinc-600">All fields are required</p>

          {/* Address Info */}
          <div className="flex items-start flex-col">
            <h3 className="mt-6 font-medium text-xl">Address Information</h3>

            <div className="flex items-start flex-col mt-3">
              <label className="uppercase text-xs font-medium">Name</label>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-black p-2 w-[300px] md:w-[500px] outline-none text-sm text-black mt-1"
              />
            </div>

            {/* Address Dropdown */}
            <div className="flex items-start flex-col mt-3">
              <label className="uppercase text-xs font-medium">Address</label>
              <Select
                onValueChange={handleAddressChange}
                value={selectedAddressId}
              >
                <SelectTrigger className="w-[300px] !rounded-none md:w-[500px] border border-black mt-1">
                  <SelectValue placeholder="Pick Your Address" />
                </SelectTrigger>
                <SelectContent>
                  {addresses.map((address) => (
                    <SelectItem key={address._id} value={address._id}>
                      {address.street}, {address.city}, {address.country}
                    </SelectItem>
                  ))}
                  <SelectItem
                    value="add"
                    className="flex items-center gap-2 text-black"
                  >
                    <Plus size={22} /> Add New Address
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Payment Method */}
            <h3 className="mt-6 font-medium text-xl">Billing Information</h3>
            <div className="flex flex-col gap-3 mt-3">
              {/* Card Option */}
              <div
                onClick={() => setPaymentMethod("card")}
                className={`flex flex-col gap-3 w-[300px] md:w-[500px] border p-3 cursor-pointer transition ${
                  paymentMethod === "card"
                    ? "border-black bg-zinc-100"
                    : "border-zinc-400"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <CreditCard size={19} /> Card
                  </p>
                  <span
                    className={`w-3 h-3 rounded-full border border-black ${
                      paymentMethod === "card" ? "bg-black" : "bg-white"
                    }`}
                  ></span>
                </div>

                {paymentMethod === "card" && (
                  <div className="flex flex-col gap-3 mt-2">
                    {/* Card Number */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Card Number"
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        maxLength={19}
                        className="border border-black p-2 w-full outline-none text-sm text-black pr-12"
                      />
                      {getCardLogo() && (
                        <Image
                          src={getCardLogo()!}
                          alt="Card Logo"
                          width={32}
                          height={20}
                          className="absolute right-2 top-1/2 -translate-y-1/2"
                        />
                      )}
                    </div>

                    {/* Expiry Date & CVV */}
                    <div className="flex gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={expiryDate}
                        onChange={handleExpiryChange}
                        maxLength={5}
                        className="border border-black p-2 w-full outline-none text-sm text-black mt-1"
                      />
                      <input
                        type="password"
                        placeholder="CVV"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        maxLength={4}
                        className="border border-black p-2 w-full outline-none text-sm text-black"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* COD Option */}
              <div
                onClick={() => setPaymentMethod("cod")}
                className={`flex items-center justify-between w-[300px] md:w-[500px] border p-3 cursor-pointer transition ${
                  paymentMethod === "cod"
                    ? "border-black bg-zinc-100"
                    : "border-zinc-400"
                }`}
              >
                <p className="flex items-center gap-2 text-sm font-medium">
                  <HandCoins size={19} /> Cash On Delivery
                </p>
                <span
                  className={`w-3 h-3 rounded-full border border-black ${
                    paymentMethod === "cod" ? "bg-black" : "bg-white"
                  }`}
                ></span>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-3 flex flex-col gap-3 md:flex-row items-start">
            <button onClick={HandleConfirmOrder} className="w-[300px] cursor-pointer md:w-[272px] h-12 flex items-center justify-center gap-2 text-sm font-medium text-white bg-black hover:bg-black/80 transition-colors">
              {CheckoutLoading ? (
                <LoaderCircle className="animate-spin" />
              ) : null}
              Confirm Order
            </button>
            <button className="w-[300px] cursor-pointer md:w-[272px] h-12 flex items-center justify-center gap-2 text-base bg-gray-300 hover:bg-gray-300/70 transition-colors text-black">
              Cancel
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className=" p-4 rounded w-full h-max md:w-[300px] bg-white">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

            {cartItems.slice(0, 3).map((item) => (
              <div
                key={item.product._id}
                className="flex flex-col md:flex-row items-start gap-4 border-b pb-4"
              >
                <Image
                  src={item.product.image}
                  alt={item.product.title}
                  width={90}
                  height={90}
                  loading="lazy"
                  className="rounded-md object-cover"
                />
                <div className="flex flex-col gap-2 text-sm">
                  <p className="font-medium">
                    {item.product.title} × {item.qty}
                  </p>
                  <p className="text-gray-700">
                    ${item.product.price.toFixed(2)}
                  </p>
                  <button
                    onClick={() => dispatch(removeFromCart(item.product._id))}
                    className="text-red-500 hover:underline flex items-center gap-1"
                  >
                    <Trash2 size={14} /> Remove from Bag
                  </button>
                </div>
              </div>
            ))}

            {cartItems.length > 3 && (
              <p className="text-xs italic text-gray-500 mb-2">
                + {cartItems.length - 3} more item
                {cartItems.length - 3 > 1 && "s"}
              </p>
            )}

            <div className="mt-2 pt-3 text-sm text-gray-800 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <hr />
              <div className="flex text-lg justify-between font-semibold text-black">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-4 text-black text-sm font-medium">
            <Lock size={16} />
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Page;
