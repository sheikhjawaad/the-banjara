import { Facebook, Instagram, Twitter } from "lucide-react";
import logo from "../assets/images/banjara-logo.png";
import { Link } from "react-router-dom";

export default function Footer() {

  const socialLinks = [
    { Icon: Facebook, link: "https://facebook.com/thebanjara.in" },
    { Icon: Instagram, link: "https://instagram.com/thebanjara.in" },
    // { Icon: Twitter, link: "https://twitter.com/thebanjara" },
  ];

  return (
    <footer className="bg-[#141414] text-gray-300 pt-24 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-x-12 gap-y-14">

        {/* BRAND */}
        <div className="md:col-span-2">
          <h1
            className="mb-6 text-[42px] md:text-[48px] font-normal tracking-wide text-white leading-none"
            style={{ fontFamily: "Samarkan" }}
          >
            The Banjara
          </h1>

          <p className="text-sm leading-relaxed max-w-md mb-8 text-gray-400">
            Bringing India's rich heritage to the modern world through authentic
            handcrafted products from all 29 states.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mb-10">
            {socialLinks.map(({ Icon, link }, i) => (
              <a
                key={i}
                href={link}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full 
                bg-black/60 hover:bg-black transition"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <div className="space-y-2 text-sm text-gray-500 leading-relaxed">
            <p>Omega City, Kharar, Mohali 140301</p>
            <p>Punjab, India</p>
            <p className="pt-2">+91 8219512860</p>
            <p>banjarae.in@gmail.com</p>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-white font-semibold mb-5 tracking-wide">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/products" className="hover:text-white transition">Products</Link></li>
            <li><Link to="/states" className="hover:text-white transition">States</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* SHOP */}
        <div>
          <h4 className="text-white font-semibold mb-5 tracking-wide">
            Shop
          </h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link to="/products" className="hover:text-white transition">All Products</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition">Wishlist</Link></li>
            <li><Link to="/account" className="hover:text-white transition">My Account</Link></li>
          </ul>
        </div>

        {/* LEGAL */}
        <div>
          <h4 className="text-white font-semibold mb-5 tracking-wide">
            Legal
          </h4>

          <ul className="space-y-3 text-sm text-gray-400 mb-8">
            <li><Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link to="/refund-policy" className="hover:text-white transition">Refund Policy</Link></li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 mt-20 pt-6 text-center text-sm text-gray-500">
        © 2025 The Banjara. All rights reserved.
      </div>
    </footer>
  );
}