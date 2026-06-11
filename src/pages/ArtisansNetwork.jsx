import { artisans } from "../data/artisans";

export default function ArtisansNetwork() {
  return (
    <main className="pt-24 bg-black text-white min-h-screen">

      <section className="max-w-7xl mx-auto px-6 py-4">

        <h1
          className="text-3xl md:text-4xl text-center mb-4 tracking-wide text-white"
          style={{ fontFamily: "Samarkan" }}
        >
          Artisans & Networks
        </h1>

    <p className="max-w-4xl mx-auto text-center text-gray-400 leading-relaxed text-sm md:text-base mb-8">
  The Artisan Network of The Banjara connects traditional artisans across
  India, preserving heritage crafts while empowering rural communities and
  bringing authentic Indian craftsmanship to modern markets.
</p>

        <div className="grid md:grid-cols-3 gap-10">

          {artisans.map((artisan) => (
            <div
              key={artisan.id}
              className="bg-[#111] border border-white/10 rounded-xl p-6"
            >
              <img
                src={artisan.image}
                alt="artisan"
                className="w-full h-64 object-cover rounded-lg mb-4"
              />

              <p className="text-gray-400 text-sm">
                {artisan.description}
              </p>
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}