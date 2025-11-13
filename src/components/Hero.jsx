import React from "react";

export default function Hero() {
  return (
    <section
      className="bg-cover bg-center py-24"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=60')"
      }}
    >
      <div className="max-w-4xl mx-auto px-4 text-white">
        <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-8">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">100gms of joy — premium jars, crafted flavours</h1>
          <p className="mt-4 text-lg opacity-90">A playful collection of single-origin & flavored instant coffees — curated to bring cafe vibes home.</p>
          <div className="mt-6 flex gap-3">
            <a href="#products" className="inline-block bg-amber-400 text-black font-semibold px-5 py-3 rounded-lg">Shop the Jars</a>
            <a href="#howto" className="inline-block border border-white/40 px-5 py-3 rounded-lg">How to Brew</a>
          </div>
        </div>
      </div>
    </section>
  );
}
