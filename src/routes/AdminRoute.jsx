import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * SINGLE SOURCE OF TRUTH
 * Frontend-only admin access using email
 */
const ADMIN_EMAILS = [
  "jawadjavid11@gmail.com",
  "tanishsharma333h@gmail.com",
];

export default function AdminRoute({ children }) {
  const { user } = useAuth();

  // ⏳ Auth not ready yet
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Logged in but not admin
  if (!ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    return <Navigate to="/" replace />;
  }

  // ✅ Admin allowed
  return children;
}
