import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, ShoppingCart, User, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
const ADMIN_EMAILS = ["jawadjavid11@gmail.com"];

import logo from "../assets/images/mainlogo.png";
import CartDrawer from "./CartDrawer";
import SearchOverlay from "./SearchOverlay";

export default function Header() {
  const { user, logout } = useAuth();
  const isAdmin = user && ADMIN_EMAILS.includes(user.email);

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { label: "About Us", path: "/about" },
    { label: "Products", path: "/products#products-grid" },
    { label: "States", path: "/states#states-grid" },
    { label: "Artisans & Networks", path: "/artisans-network" },
    { label: "Contact", path: "/contact#contact-section" },
    { label: "Terms & Conditions", path: "/terms" }, // ✅ ADDED
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
        {/* NAVBAR HEIGHT CONTROLLER */}
        <div className="max-w-7xl mx-auto px-6 h-20 md:h-20 flex items-center justify-between">
          {/* LEFT: LOGO */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="The Banjara Logo"
              className="h-12 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* CENTER: MENU (DESKTOP) */}
          <nav className="hidden md:flex gap-10 text-sm text-gray-300">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <Link to="/about" className="hover:text-white">
              About us
            </Link>
            <Link to="/products" className="hover:text-white">
              Products
            </Link>
            <Link to="/states" className="hover:text-white">
              States
            </Link>
            <Link to="/artisans-network" className="hover:text-white">
              Artisans & Networks
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>{" "}
            {/* ✅ ADDED */}
          </nav>

          {/* RIGHT: ICONS */}
          <div className="flex items-center gap-5 text-white">
            <Search
              className="w-5 h-5 cursor-pointer hover:text-[#f5a524]"
              onClick={() => setSearchOpen(true)}
            />

            <Link to="/account">
              <User className="w-5 h-5 cursor-pointer hover:text-[#f5a524]" />
            </Link>

            {/* WISHLIST ICON */}
            {wishlistCount > 0 && (
              <Link to="/wishlist" className="relative flex items-center">
                <Heart className="w-5 h-5 cursor-pointer hover:text-[#f5a524]" />
                <span className="absolute -top-2 -right-2 bg-[#f5a524] text-black text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              </Link>
            )}

            {/* CART ICON */}
            <div
              className="relative cursor-pointer"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart className="w-5 h-5 hover:text-[#f5a524]" />
              <span className="absolute -top-2 -right-2 bg-[#f5a524] text-black text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            </div>

            {/* MOBILE HAMBURGER */}
            <button className="md:hidden ml-2" onClick={() => setOpen(!open)}>
              <div
                className={`transition-transform duration-300 ${
                  open ? "rotate-90" : ""
                }`}
              >
                {open ? <X /> : <Menu />}
              </div>
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden bg-black border-t border-white/10 animate-slideDownFade">
            {navLinks.map((link, index) => (
              <Link
                key={link.label}
                to={link.path}
                style={{ animationDelay: `${index * 60}ms` }}
                className="block px-6 py-4 text-gray-300 hover:text-white border-b border-white/10 animate-fadeUp"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* CART DRAWER */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* SEARCH OVERLAY */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
