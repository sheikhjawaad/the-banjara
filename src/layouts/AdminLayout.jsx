import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  MessageCircle,
} from "lucide-react";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* SIDEBAR (DESKTOP) */}
      <aside className="hidden md:flex w-64 flex-col border-r border-white/10 p-6">
        <h2 className="text-xl font-semibold mb-8">Admin Panel</h2>

        <nav className="space-y-2">
          <NavLink to="/admin" end className="admin-link">
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/admin/orders" className="admin-link">
            <ShoppingBag size={18} />
            Orders
          </NavLink>

          <NavLink to="/admin/contacts" className="admin-link">
            <MessageCircle size={18} />
            Contacts
          </NavLink>

          <NavLink to="/admin/community" className="admin-link">
            <Users size={18} />
            Community
          </NavLink>
        </nav>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
