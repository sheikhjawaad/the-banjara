import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 mt-8 pt-20 pb-20">
      <div
        className="
          relative w-full max-w-xl
          bg-gradient-to-b from-[#111] to-[#0b0b0b]
          border border-white/10
          rounded-3xl
          px-8 py-10
          shadow-[0_30px_80px_rgba(0,0,0,0.6)]
        "
      >
        {/* SOFT GLOW */}
        <div className="absolute inset-0 rounded-3xl bg-[#f5a524]/10 blur-3xl opacity-20 pointer-events-none" />

        {/* ICON */}
        <div className="relative flex justify-center mb-6">
          <div
            className="
              w-16 h-16
              rounded-full
              flex items-center justify-center
              bg-[#f5a524]/15
              ring-1 ring-[#f5a524]/40
            "
          >
            <Check size={34} className="text-[#f5a524]" />
          </div>
        </div>

        {/* HEADING */}
        <h1 className="relative text-center text-3xl font-semibold tracking-tight">
          Order confirmed
        </h1>

        {/* SUBTEXT */}
        <p className="relative mt-3 text-center text-gray-400 text-sm leading-relaxed">
          Your order has been placed successfully.  
          We’re preparing it with care and will keep you updated.
        </p>

        {/* INFO STRIP */}
        <div
          className="
            relative mt-8
            rounded-xl
            bg-white/5
            border border-white/10
            px-5 py-4
            text-sm text-gray-300
            text-center
          "
        >
          You can track, manage, or download invoices from your orders page.
        </div>

        {/* ACTIONS */}
        <div className="relative mt-10 space-y-3">

          {/* PRIMARY CTA */}
          <button
            onClick={() => navigate("/orders")}
            className="
              w-full py-3.5 rounded-xl
              bg-[#f5a524] text-black
              font-semibold
              transition
              hover:scale-[1.02]
              active:scale-[0.98]
            "
          >
            View your orders
          </button>

          {/* SECONDARY CTA */}
          <button
            onClick={() => navigate("/products")}
            className="
              w-full py-3.5 rounded-xl
              bg-white/10
              text-white
              font-medium
              transition
              hover:bg-white/20
            "
          >
            Continue shopping
          </button>

          {/* RETURN TO HOME (SAME BUTTON STYLE) */}
          <button
            onClick={() => navigate("/")}
            className="
              w-full py-3.5 rounded-xl
              bg-white/10
              text-white
              font-medium
              transition
              hover:bg-white/20
            "
          >
            Return to home
          </button>
        </div>

        {/* FOOTER */}
        <p className="relative mt-8 text-center text-xs text-gray-500">
          Need help? Reach us at{" "}
          <span className="text-gray-300">
            support@banjarae.in
          </span>
        </p>
      </div>
    </main>
  );
}
