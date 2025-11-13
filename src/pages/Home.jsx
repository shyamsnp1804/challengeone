import React, { useState } from "react";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import HowTo from "../components/HowTo";
import Testimonials from "../components/Testimonials";
import PRODUCTS from "../data/products";

export default function Home() {
  const [query, setQuery] = useState("");
  const filtered = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Hero />
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 -mt-10">
        <section className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold">
                100gms Premium Coffee Jars
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Hand-picked flavours in premium jars.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
              />
              <select className="px-3 py-2 border rounded-lg text-sm">
                <option>Sort: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          <ProductGrid products={filtered} />
        </section>

        <HowTo />
        <Testimonials />
      </main>
    </>
  );
}
