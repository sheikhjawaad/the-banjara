export default function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 pt-28 pb-20">
      <div className="w-full max-w-md">
        <div className="bg-[#111] border border-white/10 rounded-2xl p-8 shadow-xl">
          <h1 className="text-2xl font-semibold mb-2">
            {title}
          </h1>

          <p className="text-sm text-gray-400 mb-8">
            {subtitle}
          </p>

          {children}
        </div>
      </div>
    </main>
  );
}
