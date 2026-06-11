import { X, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchIndex } from "../data/searchIndex";

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  if (!open) return null;

const q = query.toLowerCase().trim();

const results =
  q.length === 0
    ? []
    : searchIndex.filter((item) => {
        return (
          item.title.toLowerCase().includes(q) ||          // 🔹 title match
          item.type.toLowerCase().includes(q) ||           // 🔹 type match
          item.keywords.some((k) =>
            k.toLowerCase().includes(q)
          )                                                 // 🔹 keyword match
        );
      });





  return (
    <div className="fixed inset-0 bg-black/95 z-50 animate-fadeIn">
      <div className="flex items-center justify-between p-6 animate-slideDown">
        <div className="flex items-center gap-3 w-full max-w-3xl mx-auto">
          <Search className="text-gray-400" />
          <input
            type="text"
            placeholder="Search products, states, crafts..."
            className="w-full bg-transparent outline-none text-white text-lg"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <X className="text-white cursor-pointer" onClick={onClose} />
      </div>

      {/* 🔍 RESULTS */}
      {query && (
        <div className="max-w-3xl mx-auto px-6 mt-6 space-y-2">
          {results.length === 0 && (
            <p className="text-gray-500 text-sm">No results found</p>
          )}

          {results.map((item, i) => (
            <div
              key={i}
              className="cursor-pointer text-white text-sm py-2 border-b border-white/10 hover:text-[#f5a524]"
              onClick={() => {
                navigate(item.route);
                onClose();
              }}
            >
              {item.title}
              <span className="text-gray-400"> — {item.subtitle}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
