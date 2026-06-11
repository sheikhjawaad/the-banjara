import hero from "../assets/images/bg.webp";

import { Link } from "react-router-dom";
import GlobalLoader from "./GlobalRouteLoader";
import HeroSkeleton from "./skeletons/HeroSkeleton";

export default function Hero() {
  return (
    <GlobalLoader delay={600} skeleton={<HeroSkeleton />}>
      <section className="relative h-screen w-full">
        {/* Background image */}
        <img
          src={hero}
          alt="Hero background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10 flex h-full items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            {/* LOGO instead of text */}
            <h1
              className="
    mx-auto mb-6 
    text-[64px] 
    sm:text-[80px] 
    md:text-[110px] 
    lg:text-[140px] 
    leading-none
    tracking-[-0.03em]
    text-white
  "
              style={{ fontFamily: "Samarkan" }}
            >
              the banjara
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-4">
              Preserving India's Rich Heritage Through Traditional Crafts
            </p>

            <p className="text-sm md:text-base text-gray-400 mb-8">
              Discover authentic handcrafted products from all 29 states of
              India. Every purchase supports local artisans and keeps ancient
              traditions alive.
            </p>

            <Link
              to="/products"
              className="inline-block bg-[#f5a524] text-black px-8 py-3 rounded-full font-medium hover:scale-105 transition"
            >
              SHOP NOW →
            </Link>
          </div>
        </div>
      </section>
    </GlobalLoader>
  );
}
