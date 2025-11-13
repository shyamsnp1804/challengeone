import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const [src, setSrc] = useState(product.img);
  const navigate = useNavigate();
  const { addToCart, increment, getItemQty } = useCart();
  const qty = getItemQty(product.id);

  return (
    <article className="bg-white rounded-xl p-4 relative overflow-hidden shadow-soft hover:shadow-lg transition">
      <div className="relative cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
        <img
          src={src}
          alt={product.name}
          className="w-full h-56 object-cover rounded-lg"
          onError={() => setSrc("https://via.placeholder.com/600x400?text=Image+not+found")}
        />
        <div className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-xs font-semibold">
          {product.badge}
        </div>
      </div>

      <h4 className="mt-3 font-semibold text-md">{product.name}</h4>

      <div className="mt-2 flex items-center justify-between">
        <div>
          <div className="font-bold">₹{product.price}</div>
          <div className="text-xs text-gray-500 line-through">₹{product.oldPrice}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => addToCart(product)}
            className="px-3 py-2 bg-amber-400 text-black rounded-md text-sm font-semibold"
          >
            Add
          </button>
          <button
            onClick={() => increment(product.id)}
            className="px-2 py-2 border rounded-md text-sm"
            aria-label="increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-3 text-sm text-gray-600">In cart: {qty}</div>

      {product.soldOut && (
        <div className="absolute inset-0 bg-white/60 flex items-center justify-center text-xl font-bold">Sold out</div>
      )}
    </article>
  );
}
