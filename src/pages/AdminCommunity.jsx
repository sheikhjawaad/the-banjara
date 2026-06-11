import { useEffect, useState } from "react";
import {
  collection,
  orderBy,
  query,
  doc,
  updateDoc,
  onSnapshot,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { Mail, } from "lucide-react";



export default function AdminCommunity() {
  const navigate = useNavigate();
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubscriber, setSelectedSubscriber] = useState(null);



  // ✅ MUST BE OUTSIDE useEffect
  const openSubscriber = async (sub) => {
    console.log("CLICK WORKED:", sub.email);
    if (!sub.isRead) {
      // 🔥 WRITE TO FIRESTORE (SOURCE OF TRUTH)
      await updateDoc(doc(db, "communitySubscribers", sub.id), {
        isRead: true,
      });
    }

    // 🔄 UPDATE LOCAL UI
    setSubs((prev) =>
      prev.map((s) => (s.id === sub.id ? { ...s, isRead: true } : s))
    );
  };

  useEffect(() => {
    const q = query(
      collection(db, "communitySubscribers"),
      orderBy("createdAt", "desc")
    );

const unsubscribe = onSnapshot(
  q,
  (snap) => {
    setSubs(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );
    setLoading(false);
  },
  (err) => {
    console.error("Community snapshot error:", err);
    setLoading(false);
  }
);


    // cleanup listener when page unmounts
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white pt-28 px-6">
        Loading community subscribers...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold">Community Subscribers</h1>

          <button
            onClick={() => navigate("/admin")}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* LIST */}
        {subs.length === 0 ? (
          <p className="text-gray-400">No subscribers yet.</p>
        ) : (
          <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-black/40 text-gray-400">
                <tr>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Source</th>
                  <th className="px-4 py-3 text-right">Joined On</th>
                </tr>
              </thead>

              <tbody>
                {subs.map((sub) => (
                  <tr
                    key={sub.id}
                    className={`border-t border-white/10 hover:bg-white/5 transition
    ${sub.isRead ? "" : "bg-white/5"}
  `}
                  >
                    <td
                     onClick={() => setSelectedSubscriber(sub)}

                      className="px-4 py-3 text-white cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        {sub.email}
                        {!sub.isRead && (
                          <span className="h-2 w-2 rounded-full bg-green-500" />
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-gray-400">
                      {sub.source || "unknown"}
                    </td>

                    <td className="px-4 py-3 text-gray-500 text-right">
                      {sub.createdAt?.toDate().toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {selectedSubscriber && (
  <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
    <div className="bg-[#111] border border-white/10 rounded-xl max-w-md w-full p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">
          Community Subscriber
        </h3>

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

      <div className="text-sm space-y-2">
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

    </main>
    
  );
}
