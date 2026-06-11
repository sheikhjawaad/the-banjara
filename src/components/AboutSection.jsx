import { useEffect, useState } from "react";
import { Sparkles, Heart, ShieldCheck, Truck } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

/* 🔁 CTA BACKGROUND IMAGES */
import bg from "../assets/cta/bg.webp";
import hands from "../assets/cta/hands.jpg";
import img1 from "../assets/cta/img1.jpg";
import img2 from "../assets/cta/img2.jpg";
import img3 from "../assets/cta/img3.jpg";
import img4 from "../assets/cta/img4.jpg";
import img5 from "../assets/cta/img5.jpg";
import img6 from "../assets/cta/img6.jpg";

const CTA_IMAGES = [
  bg,
  hands,
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
];


export default function AboutSection() {
  const location = useLocation();
  const [current, setCurrent] = useState(0);

  /* 🔄 Rotate only if multiple images */
  useEffect(() => {
    if (CTA_IMAGES.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % CTA_IMAGES.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const items = [
    {
      icon: <Sparkles />,
      title: "Authentic Crafts",
      desc: "100% genuine handcrafted products from local artisans",
    },
    {
      icon: <Heart />,
      title: "Support Artisans",
      desc: "Every purchase directly supports traditional craftspeople",
    },
    {
      icon: <ShieldCheck />,
      title: "Quality Assured",
      desc: "Each product is carefully curated and quality checked",
    },
    {
      icon: <Truck />,
      title: "Pan-India Delivery",
      desc: "Safe and secure delivery across all states",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#121212] to-black">
      {/* ================= TEXT CONTENT ================= */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-white mb-6">
            Preserving India's Cultural Heritage
          </h2>

          <p className="text-gray-400 max-w-4xl mx-auto mb-12 text-center text-xs md:text-sm">
            Banjara is more than just a brand—it is a movement dedicated to
            preserving India's rich heritage while introducing traditional
            products to the modern world. Every purchase helps preserve
            centuries-old craft traditions and supports artisans across the
            nation.
          </p>

          {/* FEATURES */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {items.map((item, i) => (
              <div key={i}>
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#f5a524]/10 flex items-center justify-center text-[#f5a524]">
                  {item.icon}
                </div>
                <h4 className="font-medium text-white">{item.title}</h4>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= SUBTLY FRAMED IMAGE CTA ================= */}
      {location.pathname === "/" && (
        <section className="w-full bg-black">
          <div
            className="
        relative
        min-h-[100svh]
        flex items-center justify-center
        px-3 sm:px-4 md:px-6 lg:px-8
      "
          >
            {/* IMAGE CONTAINER */}
            <div
              className="
          relative w-full
          min-h-[100svh] md:min-h-[85vh]
          overflow-hidden
          rounded-xl md:rounded-2xl
        "
            >
              {/* BACKGROUND IMAGE(S) */}
              {CTA_IMAGES.length === 1 ? (
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${CTA_IMAGES[0]})` }}
                />
              ) : (
                CTA_IMAGES.map((img, index) => (
                  <div
                key={index}

                    className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                      index === current ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ backgroundImage: `url(${img})` }}
                  />
                ))
              )}

              {/* SOFT OVERLAY */}
              <div className="absolute inset-0 bg-black/50" />

              {/* CTA CONTENT */}
              <div className="relative z-10 flex min-h-[100svh] md:min-h-[85vh] flex-col items-center justify-center px-4 text-center">
                {/* PARAGRAPH TEXT */}
                <p className="max-w-4xl text-gray-200 text-base md:text-lg leading-loose mb-8"

>

                  The Banjara is a purpose-driven Indian brand founded with a
                  singular mission to revive, preserve, and celebrate India’s
                  rich craft heritage. Inspired by the spirit of wanderers who
                  carry stories across lands, we bring together master artisans
                  from all 29 states of India, forming a vibrant community
                  dedicated to keeping centuries-old traditions alive.
                </p>

                <Link
                  to="/about#about-main"
          className="inline-block bg-[#f5a524] text-black px-8 py-3 rounded-full font-medium hover:scale-105 transition"
                >
                  <span>Know More About Us</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </section>
  );
}
