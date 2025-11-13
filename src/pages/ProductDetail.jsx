import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import PRODUCTS from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const productId = Number(id);
  const product = PRODUCTS.find((p) => p.id === productId);
  const navigate = useNavigate();
  const { addToCart, increment, getItemQty } = useCart();

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <h2 className="text-xl font-bold">Product not found</h2>
        <button onClick={() => navigate("/")} className="mt-4 btn">Back to shop</button>
      </div>
    );
  }

  const qty = getItemQty(product.id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-2xl p-6 shadow-soft">
        <div>
          <img src={product.img} alt={product.name} className="w-full h-96 object-cover rounded-lg" />
        </div>

        <div>
          <h1 className="text-2xl font-extrabold">{product.name}</h1>
          <div className="mt-2 flex items-center gap-4">
            <div className="text-xl font-bold">₹{product.price}</div>
            <div className="text-sm text-gray-500 line-through">₹{product.oldPrice}</div>
            <div className="text-sm text-gray-600">• {product.badge}</div>
          </div>

          <p className="mt-6 text-gray-700">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={() => addToCart(product)}
              className="px-4 py-2 bg-amber-400 text-black rounded-md font-semibold"
            >
              Add
            </button>

            <button
              onClick={() => increment(product.id)}
              className="px-3 py-2 border rounded-md"
            >
              +
            </button>

            <div className="ml-3 text-sm text-gray-600">In cart: {qty}</div>
          </div>

          <div className="mt-6">
            <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:underline">← Back</button>
          </div>
        </div>
      </div>
    </div>
  );
}
