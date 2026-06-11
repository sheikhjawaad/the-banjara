import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const ordersRef = collection(db, "users", user.uid, "orders");

        const q = query(ordersRef, orderBy("createdAt", "desc"));
        const snap = await getDocs(q);

        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setOrders(data);
      } catch (err) {
        console.error("Orders error:", err);
        setError("Failed to load orders");
      } finally {
        setLoading(false); // ✅ ALWAYS STOP LOADING
      }
    };

    fetchOrders();
  }, [user, navigate]);

  return (
    <main className="bg-black text-white min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-2xl font-semibold mb-6">My Orders</h1>

        {/* LOADING */}
        {loading && (
          <p className="text-gray-400">Loading orders...</p>
        )}

        {/* ERROR */}
        {!loading && error && (
          <p className="text-red-400">{error}</p>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && orders.length === 0 && (
          <div className="bg-[#111] p-6 rounded-xl border border-white/10 text-center">
            <p className="text-gray-400 mb-4">
              You haven’t placed any orders yet.
            </p>
            <button
              onClick={() => navigate("/products")}
              className="bg-[#f5a524] text-black px-6 py-3 rounded-lg font-semibold"
            >
              Start Shopping
            </button>
          </div>
        )}

        {/* ORDERS LIST */}
        {!loading && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                  onClick={() => navigate(`/orders/${order.id}`)}
                className="bg-[#111] p-6 rounded-xl border border-white/10"
              >
                {/* PRODUCT PREVIEW IMAGES */}
<div className="flex items-center gap-3 mb-4">
  {order.items.slice(0, 3).map((item, idx) => (
    <img
      key={idx}
      src={item.images?.[0]}
      alt={item.name}
      className="w-10 h-10 rounded-md object-cover border border-white/10"
    />
  ))}

  {order.items.length > 3 && (
    <span className="text-xs text-gray-400">
      +{order.items.length - 3} more
    </span>
  )}
</div>

                <div className="flex justify-between items-center mb-3">
                  <p className="text-sm text-gray-400">
                    Order ID: #{order.id}
                  </p>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#f5a524]/10 text-[#f5a524]">
                    {order.status || "Processing"}
                  </span>
                </div>
<p className="text-xs text-gray-500 mb-4">
  Placed on{" "}
  {order.createdAt?.toDate
    ? order.createdAt.toDate().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—"}
</p>

                <div className="space-y-2 text-sm">
                  <p>
               <span className="text-gray-400">Items:</span>{" "}
{order.items?.reduce((sum, item) => sum + item.qty, 0) || 0}

                  </p>
                  <p>
                    <span className="text-gray-400">Total:</span>{" "}
                    ₹{order.total || 0}
                  </p>
                  <p>
                    <span className="text-gray-400">Payment:</span>{" "}
                    {order.paymentMethod?.toUpperCase() || "COD"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
