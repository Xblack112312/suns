import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white mt-16">
      {/* Full-width background wrapper */}
      <div className="w-full">
        {/* Centered content container */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div>
            <h3 className="text-3xl font-serif font-bold mb-4 text-center sm:text-left">Suns.</h3>
            <p className="text-sm text-neutral-400 leading-relaxed text-center sm:text-left">
              Classic meets modern. Discover timeless pieces for everyday style.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm uppercase tracking-wide font-semibold mb-4 text-neutral-300 text-center sm:text-left">
              Shop
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400 text-center sm:text-left">
              <li><Link href="/products" className="hover:text-white transition duration-200">All Products</Link></li>
              <li><Link href="/categories/men" className="hover:text-white transition duration-200">Men</Link></li>
              <li><Link href="/categories/women" className="hover:text-white transition duration-200">Women</Link></li>
              <li><Link href="/categories/accessories" className="hover:text-white transition duration-200">Kids</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm uppercase tracking-wide font-semibold mb-4 text-neutral-300 text-center sm:text-left">
              Support
            </h4>
            <ul className="space-y-3 text-sm text-neutral-400 text-center sm:text-left">
              <li><Link href="/" className="hover:text-white transition duration-200">Contact Us</Link></li>
              <li><Link href="/" className="hover:text-white transition duration-200">FAQs</Link></li>
              <li><Link href="/" className="hover:text-white transition duration-200">Returns</Link></li>
              <li><Link href="/" className="hover:text-white transition duration-200">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm uppercase tracking-wide font-semibold mb-4 text-neutral-300 text-center sm:text-left">
              Stay Updated
            </h4>
            <form className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white text-black px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none rounded-md"
                required
              />
              <button
                type="submit"
                className="bg-white cursor-pointer text-black text-sm uppercase py-3 px-6 font-sans font-medium rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar: also full-width */}
      <div className="w-full border-t border-neutral-800 py-6 text-center text-xs text-neutral-500 px-4">
        © {new Date().getFullYear()} Suns. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
