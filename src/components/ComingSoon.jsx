export default function ComingSoon({ stateName }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      {/* Animated Icon */}
      <div className="relative mb-6">
        <div className="w-16 h-16 rounded-full border-2 border-[#f5a524] animate-ping absolute" />
        <div className="w-16 h-16 rounded-full border-2 border-[#f5a524] flex items-center justify-center text-[#f5a524] font-bold text-xl">
          ⏳
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-2">
        Coming Soon
      </h2>

      <p className="text-gray-400 max-w-md">
        We’re currently curating authentic handcrafted products from{" "}
        <span className="text-white font-medium capitalize">
          {stateName}
        </span>.
        <br />
        Stay tuned — something special is on the way.
      </p>
    </div>
  );
}
