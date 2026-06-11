import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { Mail, } from "lucide-react";


export default function AdminContacts() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const q = query(
          collection(db, "contactMessages"),
          orderBy("createdAt", "desc")
        );
        const snap = await getDocs(q);

        setMessages(
          snap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
        );
      } catch (err) {
        console.error("Error fetching contact messages:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white pt-28 px-6">
        Loading contact messages...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold">
            Contact Messages
          </h1>

          <button
            onClick={() => navigate("/admin")}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* LIST */}
        {messages.length === 0 ? (
          <p className="text-gray-400">
            No contact messages yet.
          </p>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => setSelectedMessage(msg)}
                className="bg-[#111] border border-white/10 rounded-xl p-5 cursor-pointer hover:bg-white/5 transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-medium text-white">
                      {msg.name}
                    </p>
                    <p className="text-sm text-gray-400">
                      {msg.email}
                      {msg.phone && ` • ${msg.phone}`}
                    </p>
                  </div>

                  <p className="text-xs text-gray-500">
                    {msg.createdAt?.toDate().toLocaleString()}
                  </p>
                </div>

                <p className="text-gray-300 truncate">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ===============================
          MESSAGE DETAILS MODAL
      =============================== */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
          <div className="bg-[#111] border border-white/10 rounded-xl max-w-lg w-full p-6">
       <div className="flex justify-between items-center mb-4">
  <h3 className="text-lg font-semibold">
    Contact Message
  </h3>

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
    </main>
  );
}
