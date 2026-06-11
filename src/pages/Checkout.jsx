import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Checkout() {
  const { cart, addToCart, increaseQty, decreaseQty, removeFromCart } =
    useCart();

  const navigate = useNavigate();

const subtotal = cart.reduce(
  (sum, item) => sum + item.qty * Number(item.price),
  0
);


  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-gray-400">Your cart is empty</p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-[#f5a524] text-black rounded-lg font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-black text-white min-h-screen pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-2xl font-semibold">Checkout</h1>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-5 bg-[#111] p-4 rounded-xl border border-white/10"
            >
              <img
                src={item.images?.[0]}
                alt={item.name}
                className="w-20 h-20 object-cover rounded cursor-pointer"
                onClick={() => navigate(`/products/${item.slug}`)}
              />

              <div className="flex-1 space-y-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-400">₹{item.price}</p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => decreaseQty(item)}
                    className="p-1 border border-white/20 rounded"
                  >
                    <Minus size={14} />
                  </button>

                  <span>{item.qty}</span>

                  <button
                    onClick={() => increaseQty(item)}
                    className="p-1 border border-white/20 rounded"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end justify-between">
                <p className="font-semibold">₹{item.qty * item.price}</p>
                <Trash2
                  size={18}
                  className="text-red-400 cursor-pointer"
                  onClick={() => removeFromCart(item.id)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="bg-[#111] rounded-xl p-6 border border-white/10 h-fit sticky top-28">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <div className="border-t border-white/10 pt-3 flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button
            onClick={() => navigate("/place-order")}
            className="mt-6 w-full bg-[#f5a524] text-black py-3 rounded-lg font-semibold"
          >
            Place Order
          </button>
        </div>
      </div>
    </main>
  );
}
