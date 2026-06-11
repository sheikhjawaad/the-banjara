import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({ open, onClose }) {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!open) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  return (
    <>
      {/* BACKDROP */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* CART DRAWER */}
      <aside className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#0f0f0f] z-50 flex flex-col">
        
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white">
            Cart{" "}
            {totalItems > 0 && (
              <span className="text-gray-400">({totalItems})</span>
            )}
          </h2>

          <X
            onClick={onClose}
            className="cursor-pointer text-white hover:opacity-70"
          />
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            /* EMPTY CART */
            <div className="flex flex-col items-center justify-center text-center h-full">
              <div className="w-20 h-20 flex items-center justify-center rounded-full bg-white/5 mb-6 text-3xl">
                🛒
              </div>

              <h3 className="text-lg font-semibold text-white">
                Your cart is empty
              </h3>

              <p className="text-sm text-gray-400 mt-2 max-w-xs">
                Looks like you haven’t added anything yet.
                Discover our handcrafted collections and find something you’ll love.
              </p>

              <button
                onClick={() => {
                  onClose();
                  navigate("/products");
                }}
                className="mt-6 px-6 py-3 bg-[#f5a524] text-black rounded-lg font-semibold hover:scale-[1.03] transition"
              >
                Continue Shopping
              </button>

              <p className="text-xs text-gray-500 mt-4">
                Free delivery • Secure payments • Easy returns
              </p>
            </div>
          ) : (
            /* CART ITEMS */
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-4 border-b border-white/10"
                >
                  {/* IMAGE */}
                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg cursor-pointer"
                    onClick={() => {
                      navigate(`/products/${item.slug}`);
                      onClose();
                    }}
                  />

                  {/* DETAILS */}
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-white">
                      {item.name}
                    </p>

                    <p className="text-xs text-gray-400">
                      ₹{item.price}
                    </p>

                    {/* QTY CONTROLS (FIXED VISIBILITY) */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => decreaseQty(item)}
                        className="w-7 h-7 flex items-center justify-center border border-white/30 rounded-md text-white hover:bg-white/10 transition"
                      >
                        <Minus size={14} className="text-white" />
                      </button>

                      <span className="text-sm w-6 text-center text-white">
                        {item.qty}
                      </span>

                      <button
                        onClick={() => increaseQty(item)}
                        className="w-7 h-7 flex items-center justify-center border border-white/30 rounded-md text-white hover:bg-white/10 transition"
                      >
                        <Plus size={14} className="text-white" />
                      </button>
                    </div>
                  </div>

                  {/* PRICE + REMOVE */}
                  <div className="flex flex-col items-end justify-between">
                    <p className="text-sm font-semibold text-white">
                      ₹{item.qty * item.price}
                    </p>

                    <Trash2
                      size={16}
                      className="text-red-400 cursor-pointer hover:opacity-80"
                      onClick={() => removeFromCart(item.id)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FOOTER */}
        {cart.length > 0 && (
          <div className="border-t border-white/10 px-6 py-4 space-y-3 bg-[#0f0f0f]">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Subtotal</span>
              <span className="font-semibold text-white">
                ₹{totalAmount}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
                navigate("/checkout");
              }}
              className="w-full bg-[#f5a524] text-black py-3 rounded-lg font-semibold hover:scale-[1.02] transition"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
