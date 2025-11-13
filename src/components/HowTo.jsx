import React from "react";

export default function HowTo() {
  return (
    <section id="howto" className="mt-8 bg-white rounded-2xl p-6 shadow-soft">
      <h3 className="text-xl font-bold">How to brew a perfect cup</h3>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold">Hot Coffee</h4>
          <p className="mt-2 text-sm text-gray-600">Spoon 1.5 tsp into 150ml hot water, stir well, add milk/sugar as preferred.</p>
        </div>
        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold">Iced Coffee</h4>
          <p className="mt-2 text-sm text-gray-600">Dissolve in 50ml hot water, pour over ice, add cold milk and a dash of chocolate syrup.</p>
        </div>
        <div className="p-4 border rounded-lg">
          <h4 className="font-semibold">Frothy Treat</h4>
          <p className="mt-2 text-sm text-gray-600">Use a milk frother for cappuccino-style foam. Try with Caramel ka Kamal for extra indulgence.</p>
        </div>
      </div>
    </section>
  );
}
