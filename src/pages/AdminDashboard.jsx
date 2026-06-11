import { useEffect, useState } from "react";
import {
  collection,
  collectionGroup,
  getDocs,
  query,
  orderBy,
  limit,
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Mail,
  Users,
  IndianRupee,
  ShoppingBag,
  Send,
} from "lucide-react";

const ADMIN_EMAILS = [
  "jawadjavid11@gmail.com",
  "tanishsharma333h@gmail.com",
].map((e) => e.toLowerCase().trim());

/* ================= HELPERS ================= */
const isToday = (timestamp) => {
  if (!timestamp || !timestamp.toDate) return false;
  const d = timestamp.toDate();
  const now = new Date();
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  );
};

/* ================= MAIN ================= */
export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [communitySubs, setCommunitySubs] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [selectedSubscriber, setSelectedSubscriber] = useState(null);
  const [loading, setLoading] = useState(true);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const email = user?.email?.toLowerCase().trim();

    if (!user || !ADMIN_EMAILS.includes(email)) {
      navigate("/");
      return;
    }

    let unsubContacts = () => {};
    let unsubCommunity = () => {};

const fetchOrders = async () => {
  try {
    const snap = await getDocs(
      query(collection(db, "orders"), orderBy("createdAt", "desc"))
    );

    setOrders(
      snap.docs.map((d) => ({
        id: d.id,
        ref: d.ref,
        ...d.data(),
        status: d.data().status || "Placed",
        createdAt: d.data().createdAt || null,
        isSeenByAdmin: d.data().isSeenByAdmin ?? false,
        paymentMethod: d.data().paymentMethod || "cod",
        paymentStatus: d.data().paymentStatus || "pending",
      }))
    );
  } catch (err) {
    console.error("Order fetch error:", err);
  } finally {
    setLoading(false);
  }
};


    // CONTACTS (SAFE)
    unsubContacts = onSnapshot(
      query(
        collection(db, "contactMessages"),
        orderBy("createdAt", "desc"),
        limit(3)
      ),
      (snap) => {
        setContactMessages(
          snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }))
        );
      },
      (err) => {
        console.error("Contact snapshot error:", err);
      }
    );

    // COMMUNITY (SAFE)
    unsubCommunity = onSnapshot(
      query(
        collection(db, "communitySubscribers"),
        orderBy("createdAt", "desc"),
        limit(3)
      ),
      (snap) => {
        setCommunitySubs(
          snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }))
        );
      },
      (err) => {
        console.error("Community snapshot error:", err);
      }
    );

    fetchOrders();

    return () => {
      unsubContacts();
      unsubCommunity();
    };
  }, [user, navigate]);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white pt-28 px-6">
        Loading dashboard...
      </main>
    );
  }

  /* ================= CALCULATIONS ================= */
  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const todayOrders = orders.filter((o) => isToday(o.createdAt));
  const todayRevenue = todayOrders.reduce((s, o) => s + (o.total || 0), 0);
  const hasNewOrders = orders.some((o) => o.isSeenByAdmin === false);

  /* ================= UI ================= */
  return (
    <main className="min-h-screen bg-black text-white pt-28 pb-28">
      {/* ===== ADMIN TOP BAR ===== */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="flex items-center justify-between">
          {/* LEFT: TITLE */}
          <div>
            <h1 className="text-xl md:text-3xl font-semibold tracking-tight">
              Admin Dashboard
            </h1>
            <p className="hidden md:block text-sm text-gray-400 mt-1">
              Overview, performance & recent activity
            </p>
          </div>

          {/* RIGHT: ACTIONS */}
          <div className="flex items-center gap-3">
            {/* BACK TO HOME */}
            <button
              onClick={() => navigate("/")}
              className="
            hidden md:inline-flex
            items-center gap-2
            px-4 py-2 rounded-xl
            border border-white/10
            text-sm font-medium
            hover:bg-white/10 transition
          "
            >
              ← Back to Home
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="
            md:hidden
            w-10 h-10
            flex flex-col items-center justify-center gap-1.5
            rounded-xl border border-white/10
            hover:bg-white/5 transition
          "
              aria-label="Open menu"
            >
              <span className="w-5 h-[2px] bg-white rounded-full" />
              <span className="w-5 h-[2px] bg-white/80 rounded-full" />
              <span className="w-5 h-[2px] bg-white/60 rounded-full" />
            </button>
          </div>
        </div>

        {/* MOBILE SUBTITLE + BACK */}
        <div className="md:hidden mt-3 flex items-center justify-between">
          <p className="text-xs text-gray-400">Overview & recent activity</p>

          <button
            onClick={() => navigate("/")}
            className="text-xs text-gray-300 hover:text-white transition"
          >
            ← Home
          </button>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* METRICS */}
        <div className="grid grid-cols-2 gap-6 cursor-pointer">
          <StatBox
            icon={<ShoppingBag size={22} />}
            title="Total Orders"
            value={orders.length}
            subtitle={hasNewOrders ? "New orders received" : "All orders"}
            showDot={hasNewOrders}
            onClick={() => navigate("/admin/orders")}
          />

          <StatBox
            icon={<IndianRupee size={22} />}
            title="Total Revenue"
            value={`₹${totalRevenue}`}
            subtitle="Lifetime earnings"
          />

          <StatBox
            icon={<ShoppingBag size={22} />}
            title="Today’s Orders"
            value={todayOrders.length}
            subtitle="Orders placed today"
          />

          <StatBox
            icon={<IndianRupee size={22} />}
            title="Today’s Revenue"
            value={`₹${todayRevenue}`}
            subtitle="Today’s sales"
          />
        </div>

        {/* CONTACTS */}
        <Section
          title="Recent Contact Messages"
          action={
            <button
              onClick={() => navigate("/admin/contacts")}
              className="text-xs font-medium text-[#f5a524] hover:underline"
            >
              View all
            </button>
          }
        >
          {contactMessages.length === 0 ? (
            <Empty text="No messages yet." />
          ) : (
            <div className="flex flex-col">
              {contactMessages.map((msg, index) => (
                <div
                  key={msg.id}
                  onClick={async () => {
                    setSelectedMessage(msg);

                    if (!msg.isRead) {
                      await updateDoc(doc(db, "contactMessages", msg.id), {
                        isRead: true,
                      });
                    }
                  }}
                  className={`
            group relative px-6 py-5 cursor-pointer
            transition-all duration-200
            ${index !== 0 ? "border-t border-white/5" : ""}
            ${msg.isRead ? "" : "bg-white/[0.025]"}
            hover:bg-white/[0.05]
            active:bg-white/[0.08]
          `}
                >
                  {/* LEFT ACCENT (Unread only) */}
                  {!msg.isRead && (
                    <span className="absolute left-0 top-0 h-full w-[2px] bg-[#f5a524]" />
                  )}

                  <div className="flex items-start justify-between gap-4">
                    {/* MESSAGE META */}
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-medium tracking-tight text-white">
                        {msg.name}
                      </p>

                      <p className="text-xs text-gray-400 truncate">
                        {msg.email}
                      </p>

                      <p className="text-sm text-gray-300 truncate max-w-[90%]">
                        {msg.message}
                      </p>
                    </div>

                    {/* STATUS */}
                    {!msg.isRead && (
                      <span className="mt-1 shrink-0 h-2 w-2 rounded-full bg-[#f5a524]" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* COMMUNITY */}
        <Section
          title="Recent Community Joins"
          action={
            <button
              onClick={() => navigate("/admin/community")}
              className="text-xs font-medium text-[#f5a524] hover:underline"
            >
              View all
            </button>
          }
        >
          {communitySubs.length === 0 ? (
            <Empty text="No subscribers yet." />
          ) : (
            <div className="flex flex-col">
              {communitySubs.map((s, index) => (
                <div
                  key={s.id}
                  onClick={async () => {
                    setSelectedSubscriber(s);

                    if (!s.isRead) {
                      await updateDoc(doc(db, "communitySubscribers", s.id), {
                        isRead: true,
                      });
                    }
                  }}
                  className={`
            group relative px-6 py-4 cursor-pointer
            transition-all duration-200
            ${index !== 0 ? "border-t border-white/5" : ""}
            ${s.isRead ? "" : "bg-white/[0.025]"}
            hover:bg-white/[0.05]
            active:bg-white/[0.08]
          `}
                >
                  {/* UNREAD ACCENT */}
                  {!s.isRead && (
                    <span className="absolute left-0 top-0 h-full w-[2px] bg-[#f5a524]" />
                  )}

                  <div className="flex items-center justify-between gap-4">
                    {/* EMAIL */}
                    <p className="text-sm font-medium truncate">{s.email}</p>

                    {/* META */}
                    <div className="flex items-center gap-3 shrink-0">
                      {!s.isRead && (
                        <span className="h-2 w-2 rounded-full bg-[#f5a524]" />
                      )}

                      <span className="text-xs text-gray-500">
                        {s.createdAt?.toDate()?.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Section>
      </div>
      {/* ===== CONTACT MESSAGE MODAL ===== */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
          <div className="bg-[#111] border border-white/10 rounded-xl max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Contact Message</h3>

              <div className="flex items-center gap-4">
                {/* ✉️ MAIL */}
                <a
                  href={`mailto:${selectedMessage.email}`}
                  title="Reply via email"
                  className="text-gray-400 hover:text-[#f5a524] transition"
                >
                  <Mail size={18} />
                </a>

                {/* ❌ CLOSE */}
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="text-gray-400 hover:text-white transition"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <p>
                <span className="text-gray-400">Name:</span>{" "}
                {selectedMessage.name}
              </p>

              <p>
                <span className="text-gray-400">Email:</span>{" "}
                {selectedMessage.email}
              </p>

              {selectedMessage.phone && (
                <p>
                  <span className="text-gray-400">Phone:</span>{" "}
                  {selectedMessage.phone}
                </p>
              )}

              <p className="text-xs text-gray-500">
                {selectedMessage.createdAt?.toDate().toLocaleString()}
              </p>

              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-gray-300 whitespace-pre-line">
                  {selectedMessage.message}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* ===== COMMUNITY MODAL ===== */}
      {selectedSubscriber && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
          <div className="bg-[#111] border border-white/10 rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Community Subscriber</h3>

              <div className="flex items-center gap-4">
                {/* ✉️ MAIL */}
                <a
                  href={`mailto:${selectedSubscriber.email}`}
                  title="Send email"
                  className="text-gray-400 hover:text-[#f5a524] transition"
                >
                  <Mail size={18} />
                </a>

                {/* ❌ CLOSE */}
                <button
                  onClick={() => setSelectedSubscriber(null)}
                  className="text-gray-400 hover:text-white transition"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <p>
                <span className="text-gray-400">Email:</span>{" "}
                {selectedSubscriber.email}
              </p>

              <p>
                <span className="text-gray-400">Joined:</span>{" "}
                {selectedSubscriber.createdAt?.toDate().toLocaleString()}
              </p>

              {selectedSubscriber.source && (
                <p>
                  <span className="text-gray-400">Source:</span>{" "}
                  {selectedSubscriber.source}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE ADMIN MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* BACKDROP */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* DRAWER */}
          <div
            className="absolute right-0 top-0 h-full w-72 bg-[#0b0b0b]/90 backdrop-blur-xl
      border-l border-white/10 p-6
      animate-slideIn"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs text-gray-400">Admin</p>
                <p className="font-semibold">Menu</p>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/10 transition"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            {/* NAV */}
            <nav className="space-y-1 text-sm">
              {[
                { label: "Dashboard", path: "/admin" },
                { label: "Orders", path: "/admin/orders" },
                { label: "Contacts", path: "/admin/contacts" },
                { label: "Community", path: "/admin/community" },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl
              hover:bg-white/10 transition
              flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ChevronRight size={14} className="text-gray-400" />
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </main>
  );
}

/* ================= UI HELPERS ================= */
function StatBox({ icon, title, value, subtitle, onClick, showDot }) {
  return (
    <div
      onClick={onClick}
      className="relative rounded-2xl p-6 border border-white/10"
    >
      <div className="flex justify-between">
        <div className="relative text-[#f5a524]">
          {icon}
          {showDot && (
            <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full" />
          )}
        </div>
        {onClick && <ChevronRight size={18} />}
      </div>
      <p className="text-sm mt-4">{title}</p>
      <p className="text-2xl">{value}</p>
      <p className="text-xs">{subtitle}</p>
    </div>
  );
}

function Section({ title, action, children }) {
  return (
    <div className="border border-white/10 rounded-2xl">
      <div className="flex justify-between p-4 border-b border-white/10">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

function Empty({ text }) {
  return <p className="p-6 text-center text-gray-400">{text}</p>;
}
