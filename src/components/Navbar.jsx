import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight">Impulse — Reimagined</Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#products" className="hover:underline">Shop</a>
            <a href="#howto" className="hover:underline">How to Brew</a>
            <a href="#about" className="hover:underline">About</a>

            <div className="relative">
              <button className="px-3 py-1 rounded-md bg-brand-500 text-black font-semibold">Cart</button>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-6 h-6 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>
          </nav>

          <div className="md:hidden">
            <button className="p-2 rounded-md border">Menu</button>
          </div>
        </div>
      </div>
    </header>
  );
}
