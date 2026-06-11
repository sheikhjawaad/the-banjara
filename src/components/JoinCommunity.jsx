import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase";

export default function JoinCommunityHero() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const joinCommunity = async () => {
    if (!email || !email.includes("@")) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await addDoc(collection(db, "communitySubscribers"), {
        email,
        source: "hero",
        createdAt: serverTimestamp(),
        isRead: false,
      });

      setEmail("");
      setMessage("Welcome to the Banjara community 🤍");
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-black to-[#2a1600]">
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
          Join Our Community
        </h2>

        <p className="text-gray-300 mb-10">
          Be a part of The Banjara journey — discover stories, collections,
          and artisan chapters as they unfold.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full sm:w-[420px] px-6 py-4 rounded-full bg-black/70 text-white placeholder-gray-400 outline-none border border-white/10 focus:border-[#f5a524]"
          />

          <button
            onClick={joinCommunity}
            disabled={loading}
            className="bg-[#f5a524] text-black px-10 py-4 rounded-full font-medium hover:scale-105 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Joining..." : "Join Us"}
          </button>
        </div>

        {message && (
          <p className="mt-6 text-sm text-gray-300">
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
