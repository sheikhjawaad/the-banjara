import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Menu, X, Bell, User } from "lucide-react";

export default function AdminLayout({ children }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      {/* ===== TOP HEADER (ALL DEVICES) ===== */}
      <header className="fixed top-0 inset-x-0 h-16 z-50 bg-[#0f0f0f]/90 backdrop-blur border-b border-white/10 flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen(true)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-sm md:text-base">
            Banjara Admin
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg hover:bg-white/10">
            <Bell className="w-5 h-5 text-gray-300" />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/10">
            <User className="w-5 h-5 text-gray-300" />
          </button>
        </div>
      </header>

      <div className="flex pt-16">

        {/* ===== DESKTOP SIDEBAR ===== */}
        <aside className="hidden md:flex w-64 min-h-[calc(100vh-64px)] bg-[#0f0f0f] border-r border-white/10 p-5 flex-col">
          <nav className="space-y-1 flex-1">
            <NavItem to="/admin" label="Dashboard" />
            <NavItem to="/admin/orders" label="Orders" />
            <NavItem to="/admin/customers" label="Customers" />
            <NavItem to="/admin/products" label="Products" />
          </nav>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="text-sm text-red-400 hover:underline"
          >
            Logout
          </button>
        </aside>

        {/* ===== MOBILE OVERLAY ===== */}
        {open && (
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
          />
        )}

        {/* ===== MOBILE SIDEBAR ===== */}
        <aside
          className={`fixed top-0 left-0 h-full w-72 bg-[#0f0f0f] z-50 p-6 transform transition-transform duration-300 md:hidden
          ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold">Menu</h2>
            <button onClick={() => setOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-2">
            <NavItem to="/admin" label="Dashboard" onClick={() => setOpen(false)} />
            <NavItem to="/admin/orders" label="Orders" onClick={() => setOpen(false)} />
            <NavItem to="/admin/customers" label="Customers" onClick={() => setOpen(false)} />
            <NavItem to="/admin/products" label="Products" onClick={() => setOpen(false)} />
          </nav>
        </aside>

        {/* ===== CONTENT ===== */}
        <main className="flex-1 p-4 md:p-6 bg-[#0b0b0b]">
          {children}
        </main>
      </div>
    </div>
  );
}

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `block px-4 py-3 rounded-lg text-sm transition ${
          isActive
            ? "bg-[#f5a524]/10 text-[#f5a524]"
            : "text-gray-400 hover:bg-white/5"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
