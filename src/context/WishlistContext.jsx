import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();

  // 🔹 Load wishlist (user-aware)
  const [wishlist, setWishlist] = useState(() => {
    const key = user ? `wishlist_${user.id}` : "wishlist_guest";
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  });

  // 🔹 Save wishlist
  useEffect(() => {
    const key = user ? `wishlist_${user.id}` : "wishlist_guest";
    localStorage.setItem(key, JSON.stringify(wishlist));
  }, [wishlist, user]);

  // 🔹 Reload wishlist on login/logout
  useEffect(() => {
    const key = user ? `wishlist_${user.id}` : "wishlist_guest";
    const stored = localStorage.getItem(key);
    setWishlist(stored ? JSON.parse(stored) : []);
  }, [user]);

  // ✅ FIXED TOGGLE (NO DOUBLE TOAST)
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);

    if (exists) {
      toast("Removed from wishlist");
      setWishlist((prev) =>
        prev.filter((item) => item.id !== product.id)
      );
    } else {
      toast.success("Added to wishlist");
      setWishlist((prev) => [...prev, product]);
    }
  };

  const isWishlisted = (id) =>
    wishlist.some((item) => item.id === id);

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
