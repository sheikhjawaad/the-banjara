import { Heart, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { cart, addToCart, increaseQty, decreaseQty } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const cartItem = cart.find((item) => item.id === product.id);
  const liked = isWishlisted(product.id);

  return (
    
    <div
      onClick={() => navigate(`/products/${product.slug}`)}
      className="bg-[#111] rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition cursor-pointer"
    >
      {/* IMAGE */}
      <div className="relative h-40 sm:h-48 md:h-56 w-full">
        <img
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {/* ❤️ Wishlist */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full hover:bg-black"
        >
          <Heart
            className={`w-4 h-4 transition ${
              liked
                ? "fill-[#f5a524] text-[#f5a524]"
                : "text-white"
            }`}
          />
        </button>

        {/* Category badge */}
        <span className="absolute bottom-2 left-2 bg-[#f5a524] text-black text-[10px] px-2 py-0.5 rounded-full">
          {product.category}
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-3 sm:p-4 min-w-0">
        <h3 className="text-white font-medium text-sm sm:text-base leading-snug break-words mb-1 line-clamp-2 sm:line-clamp-none">
          {product.shortName || product.name}
        </h3>

        <p className="text-xs text-gray-400 mb-2">{product.state}</p>

        {/* PRICE + ADD */}
        <div className="flex items-center justify-between">
          <span className="text-[#f5a524] font-semibold text-sm sm:text-base">
            ₹{product.price}
          </span>

          {!cartItem ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              className="flex items-center gap-1.5 bg-[#f5a524] text-black px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium hover:scale-105 transition"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add
            </button>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 bg-[#f5a524] text-black px-2 py-1.5 rounded-md text-xs sm:text-sm font-semibold"
            >
              <button
                onClick={() => decreaseQty(product)}
                className="px-1"
              >
                −
              </button>

              <span>{cartItem.qty}</span>

              <button
                onClick={() => increaseQty(product)}
                className="px-1"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
