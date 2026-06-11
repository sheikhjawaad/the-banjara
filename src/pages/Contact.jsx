import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const submitForm = async (e) => {
    e.preventDefault(); // ⛔ STOP PAGE REFRESH

    if (!form.name || !form.email || !form.message) {
      setStatus("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      await addDoc(collection(db, "contactMessages"), {
        ...form,
        status: "new",
        createdAt: serverTimestamp(),
        isRead: false,
      });

      setForm({ name: "", email: "", phone: "", message: "" });
      setStatus("Message sent successfully 🤍");
  } catch (error) {
  console.error("Firestore error:", error);
  setStatus(error.message);
}
 finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 pt-28 pb-24">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Contact Us
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Be a part of The Banjara journey and support us in preserving
            India’s rich cultural traditions.
          </p>
        </div>

        {/* CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <a
            href="mailto:banjarae.in@gmail.com"
            className="block bg-[#111] border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition"
          >
            <Mail className="mx-auto mb-4 text-white/80" size={28} />
            <h3 className="text-lg font-medium mb-2">Email Address</h3>
            <p className="text-gray-400 text-sm">banjarae.in@gmail.com</p>
          </a>

          <a
            href="tel:+918219512860"
            className="block bg-[#111] border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition"
          >
            <Phone className="mx-auto mb-4 text-white/80" size={28} />
            <h3 className="text-lg font-medium mb-2">Phone Number</h3>
            <p className="text-gray-400 text-sm">+91 8219 5128 60</p>
          </a>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Nanga+Bhag,+Kullu,+Himachal+Pradesh+175128"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#111] border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition"
          >
            <MapPin className="mx-auto mb-4 text-white/80" size={28} />
            <h3 className="text-lg font-medium mb-2">Office Address</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Nanga Bhag, Kullu<br />
              Himachal Pradesh<br />
              PIN 175128
            </p>
          </a>
        </div>

        {/* CONTACT FORM */}
        <div className="mt-24 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold mb-3">
              Get in Touch
            </h2>
            <p className="text-gray-400">
              Write to us for collaborations, queries, or to be a part of The Banjara journey.
            </p>
          </div>

          <form onSubmit={submitForm} className="space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white"
            />

            <textarea
              rows="7"
              placeholder="Write your message here..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white resize-none min-h-[180px]"
            />

            <div className="text-center pt-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-white text-black px-10 py-3 rounded-xl font-semibold hover:bg-gray-200 transition disabled:opacity-60"
              >
                {loading ? "Sending..." : "Submit"}
              </button>
            </div>

            {status && (
              <p className="text-center text-sm text-gray-400 mt-4">
                {status}
              </p>
            )}
          </form>
        </div>

      </div>
    </main>
  );
}
