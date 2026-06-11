import { Routes, Route } from "react-router-dom";

/* 🌍 LAYOUTS */
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

/* 🌍 PUBLIC PAGES */
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import States from "./pages/States";
import StateProducts from "./pages/StateProducts";
import Contact from "./pages/Contact";
import Account from "./pages/Account";
import Checkout from "./pages/Checkout";
import PlaceOrder from "./pages/PlaceOrder";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Wishlist from "./pages/Wishlist";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import RefundPolicy from "./pages/RefundPolicy";
import ArtisansNetwork from "./pages/ArtisansNetwork";

/* 🔐 AUTH */
import Login from "./pages/Login";
import Signup from "./pages/Signup";

/* 🛠 ADMIN */
import AdminDashboard from "./pages/AdminDashboard";
import AdminOrders from "./pages/AdminOrders";
import AdminContacts from "./pages/AdminContacts";
import AdminCommunity from "./pages/AdminCommunity";
import AdminRoute from "./routes/AdminRoute";

export default function App() {
  return (
    <Routes>
      {/* 🌍 MAIN SITE (HEADER + FOOTER) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/states" element={<States />} />
        <Route path="/states/:slug" element={<StateProducts />} />
        <Route path="/artisans-network" element={<ArtisansNetwork />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/account" element={<Account />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:orderId" element={<OrderDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
      </Route>

      {/* 🔐 AUTH (NO LAYOUT) */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* 🛠 ADMIN (PROTECTED + ADMIN LAYOUT) */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="contacts" element={<AdminContacts />} />
        <Route path="community" element={<AdminCommunity />} />
      </Route>
    </Routes>
  );
}
