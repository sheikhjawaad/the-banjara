import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/images/logo.png";
import GlobalLoader from "../components/GlobalRouteLoader";
import AuthSkeleton from "../components/skeletons/AuthSkeleton";


export default function Account() {
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();
   const ADMIN_EMAILS = [
  "jawadjavid11@gmail.com",
  "tanishsharma333h@gmail.com",
];

  const isAdmin = user && ADMIN_EMAILS.includes(user.email);


  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* AMBIENT GLOW — SAME AS LOGIN */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] blur-[200px]" />
      </div>

      <GlobalLoader
        delay={800}
        skeleton={
          <div className="relative min-h-screen flex justify-center px-6 pt-[120px] pb-10">
            <AuthSkeleton />
          </div>
        }
      >
        {/* REAL CONTENT — UNCHANGED UI */}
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

            {/* NOT LOGGED IN */}
            {!user && (
              <>
                <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mt-2">
                  Welcome
                </p>

                <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
                  Sign in or create an account to manage your orders, track
                  deliveries, and experience craftsmanship rooted in India’s
                  heritage.
                </p>

                <div className="space-y-4 max-w-sm mx-auto w-full">
                  <button
                    onClick={() => navigate("/login")}
                    className="
                      w-full bg-[#f5a524] text-black py-3.5 
                      rounded-full font-semibold tracking-wide
                      hover:brightness-110 transition active:scale-[0.98]
                    "
                  >
                    Enter Banjara
                  </button>

                  <button
                    onClick={() => navigate("/signup")}
                    className="
                      w-full border border-white/20 py-3.5 
                      rounded-full font-medium tracking-wide
                      hover:bg-white/5 transition
                    "
                  >
                    Create an account
                  </button>
                </div>
              </>
            )}

            {/* LOGGED IN */}
            {user && (
              <>
                <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mt-2">
                  Welcome back
                </p>

                <p className="text-gray-400 text-sm">{user.email}</p>

                <p className="text-xs text-gray-500 tracking-wide">
                  Manage your orders, returns, and preferences
                </p>

                <div className="w-12 h-px bg-white/20 my-4" />

                <div className="space-y-4 max-w-sm mx-auto w-full">
                  <button
                    onClick={() => navigate("/")}
                    className="
                      w-full bg-[#f5a524] text-black py-3.5 
                      rounded-full font-semibold tracking-wide
                      hover:brightness-110 transition active:scale-[0.98]
                    "
                  >
                    Continue exploring Banjara
                  </button>

                  <button
                    onClick={() => navigate("/orders")}
                      className="
                      w-full bg-[#f5a524] text-black py-3.5 
                      rounded-full font-semibold tracking-wide
                      hover:brightness-110 transition active:scale-[0.98]
                    "
                  >
                    View my orders
                  </button>
                  {isAdmin && (
  <button
    onClick={() => navigate("/admin")}
    className="
      w-full border border-[#f5a524]/40 py-3.5
      rounded-full font-medium tracking-wide
      text-[#f5a524]
      hover:bg-[#f5a524]/10 transition
    "
  >
    Go to Admin Panel
  </button>
)}

                  <button
                    onClick={logout}
                    className="
                      text-red-400 text-sm tracking-wide 
                      hover:underline underline-offset-4 transition
                    "
                  >
                    Sign out
                  </button>
                  
                </div>
              </>
            )}
          </div>
        </div>
      </GlobalLoader>
    </main>
  );
}
