import React from "react";

export default function Testimonials() {
  return (
    <section className="mt-10 bg-gradient-to-red from-amber-50 to-white p-6 rounded-2xl">
      <h3 className="text-xl font-bold">What people are saying</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <blockquote className="p-4 bg-white rounded-lg shadow">"Raat ki Rani is my go-to for late-night work sessions — bold and smooth." <span className="block mt-2 text-xs text-gray-500">— Aanya</span></blockquote>
        <blockquote className="p-4 bg-white rounded-lg shadow">"NutKhat Hazelnut tastes like a cafe at home. Highly recommend!" <span className="block mt-2 text-xs text-gray-500">— Raj</span></blockquote>
        <blockquote className="p-4 bg-white rounded-lg shadow">"The packaging and flavours are playful yet premium. Love the jar sizes." <span className="block mt-2 text-xs text-gray-500">— Megh</span></blockquote>
      </div>
    </section>
  );
}
