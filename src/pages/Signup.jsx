import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import GlobalLoader from "../components/GlobalRouteLoader";
import AuthSkeleton from "../components/skeletons/AuthSkeleton";
import { Eye, EyeOff } from "lucide-react";


export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const signup = async () => {
    if (!name || !email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      setMessage("✅ Account created successfully! Redirecting…");

      setDoc(doc(db, "users", res.user.uid), {
        name,
        email,
        createdAt: serverTimestamp(),
      }).catch(console.error);

      setTimeout(() => navigate("/account"), 1500);
    } catch (err) {
      setMessage(err.message);
      setLoading(false);
      return;
    }

    setLoading(false);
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
        <div className="relative min-h-screen flex justify-center px-6 pt-[120px] pb-10">
          <div className="w-full max-w-xl text-center flex flex-col items-center gap-6">
            <img
              src={logo}
              alt="Banjara"
              className="h-14 md:h-16 object-contain"
            />

            <h1
              className="
                text-[56px] sm:text-[72px] md:text-[88px] lg:text-[96px]
                leading-none tracking-[-0.03em]
              "
              style={{ fontFamily: "Samarkan" }}
            >
              the banjara
            </h1>

            <p className="text-gray-400 text-[11px] uppercase tracking-[0.3em]">
              Authentic • Handcrafted • India
            </p>

            <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mt-2">
              Create account
            </p>

            <div className="w-full max-w-sm space-y-4">
              <input
                placeholder="Full name"
                className="w-full bg-transparent border border-white/20 rounded-full px-6 py-3.5 text-sm"
                onChange={(e) => setName(e.target.value)}
              />

              <input
                placeholder="Email address"
                className="w-full bg-transparent border border-white/20 rounded-full px-6 py-3.5 text-sm"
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
      focus:outline-none focus:border-white
      transition
    "
    onChange={(e) => setPassword(e.target.value)}
  />

  {/* 👁 Eye INSIDE input — mobile-safe */}
  <button
    type="button"
    onMouseDown={(e) => e.preventDefault()} // keeps keyboard open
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

            {message && (
              <p
                className={`text-sm ${
                  message.startsWith("✅") ? "text-green-400" : "text-red-400"
                }`}
              >
                {message}
              </p>
            )}

            <button
              onClick={signup}
              disabled={loading}
              className="w-full max-w-sm bg-[#f5a524] text-black py-3.5 rounded-full font-semibold"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>

            <p className="text-xs text-gray-400">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-[#f5a524] cursor-pointer hover:underline"
              >
                Sign in
              </span>
            </p>
          </div>
        </div>
      </GlobalLoader>
    </main>
  );
}
