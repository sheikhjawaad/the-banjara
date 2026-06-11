import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ADMIN_EMAILS = [
  "jawadjavid11@gmail.com",
  "tanishsharma333h@gmail.com",
].map((e) => e.toLowerCase().trim());

const STATUS_OPTIONS = ["Placed", "Processing", "Shipped", "Delivered"];

export default function AdminOrders() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeOrder, setActiveOrder] = useState(null);
  const [confirmingPayment, setConfirmingPayment] = useState(null);

  useEffect(() => {
    if (user === undefined) return;

    const email = user?.email?.toLowerCase().trim();

    if (!user || !ADMIN_EMAILS.includes(email)) {
      navigate("/");
      return;
    }

    const fetchOrders = async () => {
      try {
        const snap = await getDocs(
          query(collection(db, "orders"), orderBy("createdAt", "desc"))
        );

        const data = snap.docs.map((docSnap) => {
          const d = docSnap.data();

          return {
            id: docSnap.id,
            ref: doc(db, "orders", docSnap.id), // 🔥 FIXED REF
            paymentMethod: d.paymentMethod || "cod",
            paymentStatus: d.paymentStatus || "pending",
            ...d,
          };
        });

        setOrders(data);
      } catch (err) {
        console.error("Admin fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  const updateStatus = async (orderRef, newStatus) => {
    try {
      await updateDoc(orderRef, { status: newStatus });
      setOrders((prev) =>
        prev.map((o) =>
          o.ref.path === orderRef.path ? { ...o, status: newStatus } : o
        )
      );
    } catch {
      alert("Failed to update status");
    }
  };
  const markPaymentPaid = async (orderRef) => {
    try {
      await updateDoc(orderRef, {
        paymentStatus: "paid",
        codPaidAt: new Date(),
      });

      setOrders((prev) =>
        prev.map((o) =>
          o.ref.path === orderRef.path ? { ...o, paymentStatus: "paid" } : o
        )
      );

      // 🔥 UPDATE ACTIVE ORDER (THIS FIXES DRAWER)
      setActiveOrder((prev) =>
        prev && prev.ref.path === orderRef.path
          ? { ...prev, paymentStatus: "paid" }
          : prev
      );
    } catch {
      alert("Failed to update payment");
    }
  };
  const markOrderSeen = async (order) => {
    if (order.isSeenByAdmin) return;

    try {
      await updateDoc(order.ref, {
        isSeenByAdmin: true,
      });

      setOrders((prev) =>
        prev.map((o) =>
          o.ref.path === order.ref.path ? { ...o, isSeenByAdmin: true } : o
        )
      );
    } catch (err) {
      console.error("Failed to mark order as seen", err);
    }
  };

  const filteredOrders = orders
    .filter((order) => {
      const matchesSearch = order.id
        ?.toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const aTime = a.createdAt?.seconds || 0;
      const bTime = b.createdAt?.seconds || 0;

      // 🔥 MOST RECENT FIRST
      return bTime - aTime;
    });

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white pt-28 px-6">
        <p className="text-gray-400">Loading admin orders...</p>
      </main>
    );
  }

  return (
    <main className="bg-black text-white min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-2xl font-semibold mb-6">Admin – All Orders</h1>

        {/* SEARCH + FILTER */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search Order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#0d0d0d] border border-white/10 rounded-lg px-4 py-2 text-sm w-full md:w-64"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#0d0d0d] border border-white/10 rounded-lg px-4 py-2 text-sm w-full md:w-48"
          >
            <option value="All">All Status</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* ORDERS LIST */}
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const created = order.createdAt?.toDate?.();

            return (
              <div
                key={order.id}
                className="bg-[#111] border border-white/10 rounded-xl p-6"
              >
                {/* HEADER (STACKS ON MOBILE) */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <p className="text-sm text-gray-400 break-all">
                    Order ID: #{order.id}
                  </p>

                  <select
                    value={order.status}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => updateStatus(order.ref, e.target.value)}
                    className="bg-black border border-white/20 text-sm rounded px-3 py-1 w-fit"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DATE + TIME */}
                <p className="text-xs text-gray-500 mb-4">
                  {created
                    ? `Placed on ${created.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })} • ${created.toLocaleTimeString("en-IN", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}`
                    : "—"}
                </p>

                {/* PRODUCT PREVIEW */}
                <div className="flex items-center gap-3 mb-4">
                  {order.items?.slice(0, 4).map((item, idx) => (
                    <img
                      key={idx}
                      src={item.images?.[0]}
                      alt={item.name}
                      className="w-12 h-12 rounded-md object-cover border border-white/10"
                    />
                  ))}

                  {order.items?.length > 4 && (
                    <span className="text-xs text-gray-400">
                      +{order.items.length - 4}
                    </span>
                  )}
                </div>

                {/* SUMMARY */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm mb-4">
                  <p>
                    <span className="text-gray-400">Total:</span> ₹{order.total}
                  </p>

                  <p className="flex items-center">
                    <span className="text-gray-400">Payment:</span>

                    {/* COD – Pending */}
                    {order.paymentMethod === "cod" &&
                      order.paymentStatus === "pending" && (
                        <span className="ml-2 px-2 py-1 rounded text-xs font-semibold bg-yellow-500/20 text-yellow-400">
                          COD – Pending
                        </span>
                      )}

                    {/* COD – Paid */}
                    {order.paymentMethod === "cod" &&
                      order.paymentStatus === "paid" && (
                        <span className="ml-2 px-2 py-1 rounded text-xs font-semibold bg-green-500/20 text-green-400">
                          COD – Paid
                        </span>
                      )}

                    {/* Online – Paid */}
                    {order.paymentMethod === "online" &&
                      order.paymentStatus === "paid" && (
                        <span className="ml-2 px-2 py-1 rounded text-xs font-semibold bg-green-500/20 text-green-400">
                          Online – Paid
                        </span>
                      )}

                    {/* Online – Failed */}
                    {order.paymentMethod === "online" &&
                      order.paymentStatus === "failed" && (
                        <span className="ml-2 px-2 py-1 rounded text-xs font-semibold bg-red-500/20 text-red-400">
                          Payment Failed
                        </span>
                      )}
                  </p>

                  <p>
                    <span className="text-gray-400">Items:</span>{" "}
                    {order.items?.reduce((s, i) => s + i.qty, 0)}
                  </p>
                </div>
                {/* ACTIONS */}
                <div className="flex justify-end gap-3 items-center">
                  {confirmingPayment === order.id ? (
                    <>
                      <button
                        onClick={() => {
                          markPaymentPaid(order.ref);
                          setConfirmingPayment(null);
                        }}
                        className="px-3 py-1.5 rounded text-xs bg-green-500 text-black font-semibold"
                      >
                        Confirm
                      </button>

                      <button
                        onClick={() => setConfirmingPayment(null)}
                        className="px-3 py-1.5 rounded text-xs bg-[#111] border border-white/10 text-gray-300"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      {order.paymentMethod === "cod" &&
                        order.paymentStatus === "pending" && (
                          <div className="relative group">
                            <button className="px-3 py-1.5 rounded text-xs bg-[#111] border border-white/10 text-gray-300 hover:bg-white/5">
                              Actions ▾
                            </button>

                            <div
                              className="absolute right-0 mt-1 w-48 bg-[#111] border border-white/10 rounded-lg shadow-lg
                            opacity-0 group-hover:opacity-100
                            pointer-events-none group-hover:pointer-events-auto transition"
                            >
                              <button
                                onClick={() => setConfirmingPayment(order.id)}
                                className="w-full text-left px-4 py-2 text-sm hover:bg-white/5 text-green-400"
                              >
                                Confirm COD Payment
                              </button>
                            </div>
                          </div>
                        )}

                      <button
                        onClick={() => {
                          setActiveOrder(order);
                          markOrderSeen(order); // 🔥 THIS IS THE FIX
                        }}
                        className="text-sm text-[#f5a524] hover:underline"
                      >
                        View details →
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ORDER DETAILS DRAWER (UNCHANGED STRUCTURE) */}
      {activeOrder && (
        <div className="fixed inset-0 z-50 bg-black/60">
          <div className="absolute right-0 top-0 h-full w-full md:w-[460px] bg-[#0d0d0d] border-l border-white/10 flex flex-col">
            {/* ===== HEADER (STICKY) ===== */}
            <div className="sticky top-0 z-10 bg-[#0d0d0d] border-b border-white/10 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-400">Order</p>
                  <h2 className="text-lg font-semibold">#{activeOrder.id}</h2>
                </div>

                <span className="text-xs px-3 py-1 rounded-full bg-[#f5a524]/10 text-[#f5a524]">
                  {activeOrder.status}
                </span>
              </div>
            </div>

            {/* ===== CONTENT ===== */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* TIMELINE */}
              <div>
                <p className="text-sm font-semibold mb-3">Order Timeline</p>
                <div className="space-y-2 text-sm">
                  {["Placed", "Processing", "Shipped", "Delivered"].map(
                    (step) => (
                      <div key={step} className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            step === activeOrder.status
                              ? "bg-[#f5a524]"
                              : "bg-white/20"
                          }`}
                        />
                        <span
                          className={
                            step === activeOrder.status
                              ? "text-white"
                              : "text-gray-400"
                          }
                        >
                          {step}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* CUSTOMER */}
              <div className="bg-[#111] rounded-xl border border-white/10 p-4">
                <p className="text-sm font-semibold mb-2">Customer</p>
                <p className="text-sm text-gray-300">
                  {activeOrder.address?.fullName}
                </p>
                <p className="text-xs text-gray-400">
                  Phone: {activeOrder.address?.phone}
                </p>
              </div>

              {/* ADDRESS */}
              <div className="bg-[#111] rounded-xl border border-white/10 p-4">
                <p className="text-sm font-semibold mb-2">Delivery Address</p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {activeOrder.address?.street}, {activeOrder.address?.city}
                  <br />
                  {activeOrder.address?.state} - {activeOrder.address?.pincode}
                </p>
              </div>

              {/* ITEMS */}
              <div>
                <p className="text-sm font-semibold mb-3">Items</p>
                <div className="space-y-3">
                  {activeOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex gap-3 bg-[#111] p-3 rounded-lg border border-white/10"
                    >
                      <img
                        src={item.images?.[0]}
                        alt={item.name}
                        className="w-14 h-14 rounded-md object-cover border border-white/10"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.qty}</p>
                      </div>
                      <p className="text-sm">₹{item.price * item.qty}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* PAYMENT SUMMARY */}
              <div className="bg-[#111] rounded-xl border border-white/10 p-4 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Payment</span>
                  {activeOrder.paymentMethod === "cod" &&
                    activeOrder.paymentStatus === "pending" && (
                      <span className="px-2 py-1 rounded text-xs bg-yellow-500/20 text-yellow-400">
                        COD – Pending
                      </span>
                    )}

                  {activeOrder.paymentMethod === "cod" &&
                    activeOrder.paymentStatus === "paid" && (
                      <span className="px-2 py-1 rounded text-xs bg-green-500/20 text-green-400">
                        COD – Paid
                      </span>
                    )}

                  {activeOrder.paymentMethod === "online" &&
                    activeOrder.paymentStatus === "paid" && (
                      <span className="px-2 py-1 rounded text-xs bg-green-500/20 text-green-400">
                        Online – Paid
                      </span>
                    )}
                </div>

                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>₹{activeOrder.total}</span>
                </div>
              </div>
            </div>

            {/* ===== FOOTER ACTIONS ===== */}
            <div className="border-t border-white/10 p-4 flex gap-3">
              <button
                onClick={() => navigator.clipboard.writeText(activeOrder.id)}
                className="flex-1 bg-[#111] border border-white/10 rounded-lg py-2 text-sm"
              >
                Copy Order ID
              </button>

              <button
                onClick={() => setActiveOrder(null)}
                className="flex-1 bg-[#f5a524] text-black rounded-lg py-2 text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
