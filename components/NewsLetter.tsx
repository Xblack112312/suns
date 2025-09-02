import React from "react";
import { toast } from "sonner";

const NewsLetter = () => {
  const SubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast.success("You Subscribed Successfully.")
  }

  return (
    <section className="w-full bg-neutral-100 py-12 mt-6 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
      
      {/* Title */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold text-black leading-tight">
        Subscribe & Get <span className="text-gray-700">10% Off</span>
      </h2>

      {/* Subtitle */}
      <p className="text-sm sm:text-base text-neutral-600 mt-3 max-w-md">
        Join our mailing list for exclusive offers, style updates, and early access to new arrivals.
      </p>

      {/* Form */}
      <form onClick={SubmitForm} className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full max-w-sm sm:max-w-md lg:max-w-lg">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full flex-1 px-4 py-3 text-sm sm:text-base bg-white text-black placeholder:text-neutral-500 focus:outline-none border border-neutral-300 rounded-md focus:ring-1 focus:ring-black"
          required
        />
        <button
          type="submit"
          className="w-[130px] transition hover:bg-black/80 text-center cursor-pointer bg-black rounded-lg text-white font-medium p-3 "
      >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default NewsLetter;
