import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";
import { generateInvoice } from "../utils/generateInvoice.jsx";


const ORDER_STEPS = ["Placed", "Processing", "Shipped", "Delivered"];



export default function OrderDetails() {
  const { orderId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrder = async () => {
      try {
        const ref = doc(db, "users", user.uid, "orders", orderId);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setOrder(snap.data());
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, user, navigate]);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white pt-28 px-6">
        <p className="text-gray-400">Loading order...</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="min-h-screen bg-black text-white pt-28 px-6">
        <p className="text-red-400">Order not found.</p>
      </main>
    );
  }

  return (
    <main className="bg-black text-white min-h-screen pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6 space-y-6">

        <button
          onClick={() => navigate(-1)}
          className="text-sm text-gray-400 hover:text-white"
        >
          ← Back to orders
        </button>

        <div className="bg-[#111] border border-white/10 rounded-xl p-6">
          <h1 className="text-xl font-semibold mb-1">
            Order #{orderId}
          </h1>

          <p className="text-sm text-gray-400 mb-4">
            Placed on{" "}
            {order.createdAt?.toDate().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>

 <div className="space-y-4 mt-4">
  {order.items.map((item, idx) => (
    <div
      key={idx}
      className="flex items-center gap-4 border-b border-white/10 pb-4"
    >
      {/* PRODUCT IMAGE */}
      <img
        src={item.images?.[0]}
        alt={item.name}
        className="w-16 h-16 rounded-md object-cover border border-white/10"
      />

      {/* PRODUCT INFO */}
      <div className="flex-1">
        <p className="text-sm font-medium text-white">
          {item.name}
        </p>
        <p className="text-xs text-gray-400">
          Qty: {item.qty}
        </p>
      </div>

      {/* PRICE */}
      <p className="text-sm font-semibold">
        ₹{item.price * item.qty}
      </p>
    </div>
  ))}
</div>


          <div className="border-t border-white/10 mt-4 pt-4 flex justify-between font-semibold">
            <span>Total</span>
            <span>₹{order.total}</span>
          </div>

          <div className="mt-4 text-sm text-gray-400">
            Payment: {order.paymentMethod?.toUpperCase() || "COD"}
          </div>
<button
  onClick={() => {
    console.log("INVOICE BUTTON CLICKED");
    generateInvoice({ ...order, id: orderId });
  }}
  className="mt-6 w-full bg-[#f5a524] text-black py-3 rounded-lg font-semibold hover:scale-[1.02] transition"
>
  Download Invoice (PDF)
</button>

<div className="mt-10">
  <h2 className="text-sm font-semibold text-white mb-5">
    Order status
  </h2>

  <div className="flex items-center justify-between relative">
    {ORDER_STEPS.map((step, index) => {
      const currentIndex = ORDER_STEPS.indexOf(order.status || "Placed");

const isCompleted =
  index < currentIndex ||
  order.status === "Delivered";

      const isCurrent = index === currentIndex;

      return (
        <div
          key={step}
          className="flex-1 flex flex-col items-center relative"
        >
          {/* LINE (except first step) */}
          {index !== 0 && (
            <div
              className={`absolute top-[7px] left-[-50%] w-full h-[2px] ${
                isCompleted
                  ? "bg-[#f5a524]"
                  : "border-t border-dashed border-gray-600"
              }`}
            />
          )}

          {/* DOT */}
          <div
            className={`z-10 w-3 h-3 rounded-full ${
              isCompleted
                ? "bg-[#f5a524]"
                : isCurrent
                ? "border-2 border-[#f5a524] bg-black"
                : "border border-gray-500 bg-black"
            }`}
          />

          {/* LABEL */}
          <p
            className={`mt-3 text-[11px] font-medium ${
              isCompleted || isCurrent
                ? "text-white"
                : "text-gray-500"
            }`}
          >
            {step}
          </p>
        </div>
      );
    })}
  </div>
</div>



          <div className="mt-2">
            <span className="inline-block text-xs px-3 py-1 rounded-full bg-[#f5a524]/10 text-[#f5a524]">
              {order.status || "Processing"}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
