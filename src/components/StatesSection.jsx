import { states } from "../data/states";
import { useNavigate } from "react-router-dom";

export default function StatesSection({ limit }) {
  const navigate = useNavigate();

  // ✅ LOGIC ONLY (UI untouched)
  const visibleStates = limit ? states.slice(0, limit) : states;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      
      {/* HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="text-2xl md:text-3xl font-semibold text-white">
          Explore India’s 29 States
        </h2>
        <p className="text-gray-400 mt-3 text-sm md:text-base">
          Journey through India’s diverse cultural landscape. Each state
          celebrates unique traditions, crafts, and artisan communities.
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {visibleStates.map((state) => (
          <button
            key={state.id}
            type="button"
            onClick={() => navigate(`/states/${state.slug}`)}
            className="group text-left w-full focus:outline-none"
          >
            {/* CARD */}
            <div className="relative h-[280px] rounded-2xl overflow-hidden bg-[#111]">
              <img
                src={state.image}
                alt={state.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-black/30 to-transparent" />

              {/* TITLE */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg font-semibold tracking-wide text-white">
                  {state.name.toUpperCase()}
                </h3>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="mt-4 text-sm text-gray-400 leading-relaxed line-clamp-3">
              {state.description}
            </p>
          </button>
        ))}
      </div>

      {/* ✅ EXPLORE ALL BUTTON (ONLY ON HOME) */}
      {limit && (
        <div className="mt-16 text-center">
          <button
            onClick={() => navigate("/states")}
            className="inline-block px-8 py-3 rounded-full border border-[#f5a524] text-[#f5a524] hover:bg-[#f5a524] hover:text-black transition"
          >
            Explore All 29 States
          </button>
        </div>
      )}
    </section>
  );
}
