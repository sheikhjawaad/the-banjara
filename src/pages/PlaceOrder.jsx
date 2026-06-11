import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function PlaceOrder() {
  const { user } = useAuth();
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [paymentError, setPaymentError] = useState(null);
  const [formError, setFormError] = useState(null);

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const shipping = subtotal > 0 ? 99 : 0;
  const totalAmount = subtotal + shipping;

  /* ================= PINCODE AUTO FILL ================= */
  const handlePincodeChange = async (value) => {
    setAddress({ ...address, pincode: value });
    if (value.length !== 6) return;

    try {
      setPincodeLoading(true);
      const res = await fetch(`https://api.postalpincode.in/pincode/${value}`);
      const data = await res.json();

      if (data[0]?.Status === "Success") {
        const postOffice = data[0].PostOffice[0];
        setAddress((prev) => ({
          ...prev,
          city: postOffice.District,
          state: postOffice.State,
        }));
      }
    } catch {
      console.error("Pincode lookup failed");
    } finally {
      setPincodeLoading(false);
    }
  };

  /* ================= RAZORPAY ================= */
  const handleOnlinePayment = () => {
    // 🔐 PROTECT ONLINE PAYMENT
    if (!user) {
      navigate("/login");
      return;
    }
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: totalAmount * 100,
      currency: "INR",
      name: "The Banjara",
      description: "Order Payment",

      handler: async (response) => {
        const orderData = {
          userId: user.uid,
          items: cart,
          subtotal,
          shipping,
          total: totalAmount,
          paymentMethod: "online",
          paymentStatus: "paid",
          paymentId: response.razorpay_payment_id,
          status: "Placed",
          isSeenByAdmin: false,
          address,
          createdAt: serverTimestamp(),
        };

        // user order
        await addDoc(collection(db, "users", user.uid, "orders"), orderData);

        // admin order ✅
        await addDoc(collection(db, "orders"), orderData);

        clearCart();
        navigate("/order-success");
      },
      modal: {
        ondismiss: () => {
          setPaymentError({
            title: "Payment Cancelled",
            message: "You closed the payment window. No amount was charged.",
          });
          setLoading(false);
        },
      },

      prefill: {
        name: address.fullName,
        contact: address.phone,
      },

      theme: { color: "#f5a524" },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", (response) => {
      setPaymentError({
        title: "Payment Failed",
        message:
          response?.error?.description ||
          "The transaction could not be completed. Please try again.",
      });
      setLoading(false);
    });

    rzp.open();
  };
  const validateAddress = () => {
    if (!address.fullName.trim()) return "Please enter your full name.";

    if (!/^[6-9]\d{9}$/.test(address.phone))
      return "Please enter a valid 10-digit mobile number.";

    if (!address.street.trim()) return "Please enter your street address.";

    if (!address.city.trim()) return "Please enter your city.";

    if (!address.state.trim()) return "Please enter your state.";

    if (!/^\d{6}$/.test(address.pincode))
      return "Please enter a valid 6-digit pincode.";

    return null;
  };

  /* ================= PLACE ORDER ================= */
  const placeOrder = async () => {
    if (!user) return navigate("/login");

    if (cart.length === 0) {
      setFormError("Your cart is empty.");
      return;
    }

    const error = validateAddress();
    if (error) {
      setFormError(error);
      return;
    }

    try {
      setLoading(true);

      if (paymentMethod === "cod") {
        const orderData = {
          userId: user.uid,
          items: cart,
          subtotal,
          shipping,
          total: totalAmount,
          paymentMethod: "cod",
          paymentStatus: "pending",
          status: "Placed",
          isSeenByAdmin: false,
          address,
          createdAt: serverTimestamp(),
        };

        // user order
        await addDoc(collection(db, "users", user.uid, "orders"), orderData);

        // admin order ✅
        await addDoc(collection(db, "orders"), orderData);

        clearCart();
        navigate("/order-success");
      } else {
        handleOnlinePayment();
      }
    } catch (err) {
      console.error(err);
      setFormError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI (UNCHANGED) ================= */
  return (
    <main className="bg-black text-white min-h-screen pt-28 pb-20">
      <div className="max-w-xl mx-auto px-6">
        <h1 className="text-2xl font-semibold mb-6">Review & Place Order</h1>

        {/* DELIVERY ADDRESS */}
        <div className="bg-[#111] border border-white/10 rounded-xl p-6 mb-6 space-y-3">
          <h2 className="text-sm font-semibold">Delivery Address</h2>

          <input
            className="auth-input"
            placeholder="Full Name"
            required
            minLength={3}
            onChange={(e) =>
              setAddress({ ...address, fullName: e.target.value })
            }
          />

          <input
            className="auth-input"
            placeholder="Mobile Number"
            inputMode="numeric"
            maxLength={10}
            required
            onChange={(e) =>
              setAddress({
                ...address,
                phone: e.target.value.replace(/\D/g, ""),
              })
            }
          />

          <input
            className="auth-input"
            placeholder="Street Address"
            required
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-3">
            {/* CITY */}
            <input
              className="auth-input"
              placeholder="City"
              value={address.city}
              required
              minLength={2}
              onChange={(e) =>
                setAddress({
                  ...address,
                  city: e.target.value.replace(/[^a-zA-Z\s]/g, ""),
                })
              }
            />

            {/* STATE */}
            <input
              className="auth-input"
              placeholder="State"
              value={address.state}
              required
              minLength={2}
              onChange={(e) =>
                setAddress({
                  ...address,
                  state: e.target.value.replace(/[^a-zA-Z\s]/g, ""),
                })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              className="auth-input"
              placeholder="Pincode"
              inputMode="numeric"
              maxLength={6}
              required
              onChange={(e) =>
                handlePincodeChange(e.target.value.replace(/\D/g, ""))
              }
            />

            <input
              className="auth-input"
              placeholder="Landmark"
              onChange={(e) =>
                setAddress({ ...address, landmark: e.target.value })
              }
            />
          </div>

          {pincodeLoading && (
            <p className="text-xs text-gray-400">Fetching city & state…</p>
          )}
        </div>

        {/* ORDER SUMMARY + PAYMENT */}
        <div className="bg-[#111] border border-white/10 rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-semibold">Order Summary</h2>
          {/* PAYMENT METHOD */}
          <div className="space-y-2">
            <p className="text-xs text-gray-400">Payment Method</p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`flex-1 py-2 rounded-lg border text-sm ${
                  paymentMethod === "cod"
                    ? "bg-[#f5a524] text-black border-[#f5a524]"
                    : "border-white/20 text-white"
                }`}
              >
                Cash on Delivery
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("online")}
                className={`flex-1 py-2 rounded-lg border text-sm ${
                  paymentMethod === "online"
                    ? "bg-[#f5a524] text-black border-[#f5a524]"
                    : "border-white/20 text-white"
                }`}
              >
                Pay Online
              </button>
            </div>
          </div>

          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <img src={item.images?.[0]} className="w-14 h-14 rounded-md" />
              <div className="flex-1">
                <p className="text-sm">{item.name}</p>
                <p className="text-xs text-gray-400">Qty: {item.qty}</p>
              </div>
              <p>₹{item.price * item.qty}</p>
            </div>
          ))}

          <div className="pt-3 border-t border-white/10 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>

          {/* PLACE ORDER BUTTON */}
          <button
            onClick={placeOrder}
            disabled={loading}
            className="w-full bg-[#f5a524] text-black py-3 rounded-lg font-semibold"
          >
            {loading
              ? "Processing..."
              : paymentMethod === "cod"
              ? "Place Order (COD)"
              : "Pay Securely with Razorpay"}
          </button>
        </div>
      </div>
      {paymentError && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-[#111] border border-red-500/30 rounded-2xl p-6 w-[90%] max-w-sm text-center animate-fadeIn">
            {/* Icon */}
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500 text-xl">
              ✕
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold mb-2">{paymentError.title}</h3>

            {/* Message */}
            <p className="text-sm text-gray-400 mb-6">{paymentError.message}</p>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setPaymentError(null);
                  placeOrder(); // 🔐 keeps login check
                }}
                className="flex-1 bg-[#f5a524] text-black py-2 rounded-lg font-semibold"
              >
                Retry Payment
              </button>

              <button
                onClick={() => setPaymentError(null)}
                className="flex-1 border border-white/20 py-2 rounded-lg text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {formError && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-[90%] max-w-sm text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#f5a524]/10 text-[#f5a524] text-xl">
              !
            </div>

            <h3 className="text-lg font-semibold mb-2">Incomplete Details</h3>

            <p className="text-sm text-gray-400 mb-6">{formError}</p>

            <button
              onClick={() => setFormError(null)}
              className="w-full bg-[#f5a524] text-black py-2 rounded-lg font-semibold"
            >
              OK, I’ll Fix It
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
