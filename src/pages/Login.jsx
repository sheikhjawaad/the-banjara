import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import GlobalLoader from "../components/GlobalRouteLoader";
import AuthSkeleton from "../components/skeletons/AuthSkeleton";
import { Eye, EyeOff } from "lucide-react";
import { sendPasswordResetEmail } from "firebase/auth";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState("");

  const navigate = useNavigate();

  const login = async () => {
    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      // ✅ admin check
      const ADMIN_EMAILS = [
        "jawadjavid11@gmail.com",
        "tanishsharma333h@gmail.com",
      ];

 if (ADMIN_EMAILS.includes(user.email)) {
  navigate("/admin"); // 👑 ADMIN DASHBOARD
} else {
  navigate("/"); // 👤 NORMAL USER HOME
}

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };
  const handleForgotPassword = async () => {
    if (!email) {
      setResetMessage("Please enter your email address first.");
      return;
    }

    try {
      setResetLoading(true);
      setResetMessage("");

      await sendPasswordResetEmail(auth, email);

      setResetMessage("Password reset link sent. Check your email.");
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        setResetMessage("No account found with this email.");
      } else if (error.code === "auth/invalid-email") {
        setResetMessage("Please enter a valid email address.");
      } else {
        setResetMessage("Unable to send reset email. Try again.");
      }
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* AMBIENT GLOW */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] blur-[200px]" />
      </div>

      <GlobalLoader
        delay={600}
        skeleton={
          <div className="relative min-h-screen flex justify-center px-6 pt-[120px] pb-10">
            <AuthSkeleton />
          </div>
        }
      >
        {/* REAL CONTENT — UNCHANGED DESIGN */}
        <div className="relative min-h-screen flex justify-center px-6 pt-[120px] pb-10">
          <div className="w-full max-w-xl text-center flex flex-col items-center gap-6">
            {/* LOGO */}
            <img
              src={logo}
              alt="Banjara"
              className="h-14 md:h-16 object-contain"
            />

            {/* BRAND */}
            <h1
              className="
                text-[56px]
                sm:text-[72px]
                md:text-[88px]
                lg:text-[96px]
                leading-none
                tracking-[-0.03em]
              "
              style={{ fontFamily: "Samarkan" }}
            >
              the banjara
            </h1>

            {/* TAGLINE */}
            <p className="text-gray-400 text-[11px] uppercase tracking-[0.3em]">
              Authentic • Handcrafted • India
            </p>

            {/* WELCOME */}
            <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mt-2">
              Welcome back
            </p>

            {/* INPUTS */}
            <div className="w-full max-w-sm space-y-4">
              <input
                type="email"
                placeholder="Email address"
                className="
                  w-full bg-transparent border border-white/20 
                  rounded-full px-6 py-3.5 text-sm 
                  placeholder-gray-500
                  focus:outline-none focus:border-[#f5a524]
                  transition
                "
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="
      w-full bg-transparent border border-white/20
      rounded-full px-6 py-3.5 pr-14 text-sm
      placeholder-gray-500
      focus:outline-none focus:border-[#f5a524]
      transition
    "
                  onChange={(e) => setPassword(e.target.value)}
                />

                {/* 👁 Eye INSIDE input — FIXED for mobile */}
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()} // 🔥 keeps keyboard open
                  onClick={() => setShowPassword(!showPassword)}
                  className="
      absolute right-5 top-1/2 -translate-y-1/2
      text-gray-400 hover:text-[#f5a524]
      transition
    "
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="flex justify-end mt-1">
              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={resetLoading}
                className="text-[11px] text-gray-400 hover:text-[#f5a524] transition disabled:opacity-50"
              >
                {resetLoading ? "Sending..." : "Forgot password?"}
              </button>
            </div>

            {/* CTA */}
            <button
              onClick={login}
              disabled={loading}
              className="
                w-full max-w-sm bg-[#f5a524] text-black py-3.5 
                rounded-full font-semibold tracking-wide
                hover:brightness-110 transition 
                active:scale-[0.98]
                disabled:opacity-60
              "
            >
              {loading ? "Entering..." : "Enter Banjara"}
            </button>
            {resetMessage && (
              <p className="text-[11px] text-gray-400 mt-3 tracking-wide">
                {resetMessage}
              </p>
            )}

            {/* FOOTER LINK */}
            <p className="text-xs text-gray-400">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/signup")}
                className="text-[#f5a524] cursor-pointer hover:underline underline-offset-4"
              >
                Create one
              </span>
            </p>
          </div>
        </div>
      </GlobalLoader>
    </main>
  );
}
