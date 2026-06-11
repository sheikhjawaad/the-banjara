import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, Mousewheel } from "swiper/modules";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/navigation";

export default function ProductDetail() {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
const handleBuyNow = () => {
  // 1️⃣ Clear old cart
  localStorage.removeItem("cart");

  // 2️⃣ Add ONLY this product to cart
  addToCart({
    ...product,
    qty: 1,
  });

  // 3️⃣ Go to checkout
  navigate("/checkout");
};



  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
const [lightboxImage, setLightboxImage] = useState(null);
const [lightboxIndex, setLightboxIndex] = useState(0);



  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Product not found
      </div>
    );
  }

  /* 🔑 Keep active thumbnail always visible (forward + backward) */
  const centerThumb = (index) => {
    if (!thumbsSwiper) return;

    const visible = 3;
    const max = product.images.length - visible;
    const target = Math.min(
      Math.max(index - Math.floor(visible / 2), 0),
      Math.max(max, 0)
    );

    thumbsSwiper.slideTo(target, 300);
  };

  useEffect(() => {
    if (product.images.length > 3) {
      centerThumb(activeIndex);
    }
  }, [activeIndex]);

  return (
    <main className="bg-black text-white px-4 pb-28 pt-[96px] md:pt-[112px]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* IMAGE SECTION */}
        <div className="bg-[#111] rounded-xl p-3">
          {/* MAIN IMAGE */}
          <Swiper
            modules={[Thumbs, Mousewheel]}
            thumbs={{ swiper: thumbsSwiper }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            centeredSlides
            mousewheel={{
              forceToAxis: false,
              sensitivity: 1,
              releaseOnEdges: true,
            }}
            className="rounded-lg overflow-hidden"
          >
            {product.images.map((img, i) => (
              <SwiperSlide key={i}>
           <img
  src={img}
  alt={product.name}
  onClick={() => {
    setLightboxImage(img);
    setLightboxIndex(i);
    setLightboxOpen(true);
  }}
  className="w-full h-auto object-contain rounded-lg cursor-zoom-in"
/>

              </SwiperSlide>
            ))}
          </Swiper>

          {/* PREMIUM THUMBNAILS + DOTS */}
          <div className="mt-4 flex flex-col items-center gap-2">
            {/* THUMB STRIP */}
            <div className="relative w-full max-w-[240px] overflow-hidden">
              <Swiper
                onSwiper={setThumbsSwiper}
                modules={[Thumbs, Mousewheel]}
                spaceBetween={0}
                slidesPerView={3}
                slideToClickedSlide
                mousewheel={{
                  forceToAxis: false,
                  sensitivity: 0.7,
                  releaseOnEdges: true,
                }}
                className="overflow-hidden"
              >
                {product.images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className="py-[3px]">
                      <div
                        className={`
                          w-[52px] h-[52px] mx-auto rounded-md overflow-hidden
                          cursor-pointer transition-all duration-300
                          ${
                            activeIndex === i
                              ? "shadow-[0_0_0_2px_#f5a524,0_0_10px_rgba(245,165,36,0.35)] scale-[1.03]"
                              : "opacity-50 hover:opacity-90"
                          }
                        `}
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* MODERN DOT / PROGRESS INDICATOR */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-1.5">
                {product.images.map((_, i) => (
                  <span
                    key={i}
                    className={`
                      transition-all duration-300
                      ${
                        activeIndex === i
                          ? "w-4 h-[3px] rounded-full bg-[#f5a524]"
                          : "w-[6px] h-[6px] rounded-full bg-white/30"
                      }
                    `}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* INFO SECTION */}
        <div className="space-y-5">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
              {product.name}
            </h1>
            <p className="text-gray-400 mt-1 text-sm">State - {product.state}</p>
          </div>

          <p className="text-lg md:text-xl font-semibold text-[#f5a524]">
          ₹{product.price}
          </p>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            {product.description}
          </p>

          {/* FEATURES */}
          <div>
            <h3 className="font-medium mb-3 text-sm uppercase tracking-wide text-gray-300">
              Key Features
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {product.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 bg-[#f5a524] rounded-full" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          {/* PRODUCT DETAILS (DYNAMIC) */}
{product.details && (
  <div className="space-y-6 mt-6">
    {product.details.map((section, i) => (
      <div key={i}>
        <h3 className="font-medium mb-3 text-sm uppercase tracking-wide text-gray-300">
          {section.title}
        </h3>

        <ul className="space-y-2 text-sm text-gray-300">
          {section.items.map((item, j) => (
            <li key={j} className="flex items-start gap-2">
              <span className="mt-1 w-1.5 h-1.5 bg-[#f5a524] rounded-full" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)}

{/* DESIGN */}
{product.design && (
  <div>
    <h3 className="font-medium mb-3 text-sm uppercase tracking-wide text-gray-300">
      Design
    </h3>
    <ul className="space-y-2 text-sm text-gray-300">
      <li className="flex items-start gap-2">
        <span className="mt-1 w-1.5 h-1.5 bg-[#f5a524] rounded-full" />
        {product.design}
      </li>
    </ul>
  </div>
)}

{/* SIZE & DIMENSIONS */}
{product.sizeDimensions && (
  <div>
    <h3 className="font-medium mb-3 text-sm uppercase tracking-wide text-gray-300">
      Size & Dimensions
    </h3>
    <ul className="space-y-2 text-sm text-gray-300">
      <li className="flex items-start gap-2">
        <span className="mt-1 w-1.5 h-1.5 bg-[#f5a524] rounded-full" />
        Length: {product.sizeDimensions.length}
      </li>
      <li className="flex items-start gap-2">
        <span className="mt-1 w-1.5 h-1.5 bg-[#f5a524] rounded-full" />
        Width: {product.sizeDimensions.width}
      </li>
    </ul>
  </div>
)}

{/* USAGE */}
{product.usage && (
  <div>
    <h3 className="font-medium mb-3 text-sm uppercase tracking-wide text-gray-300">
      Usage
    </h3>
    <ul className="space-y-2 text-sm text-gray-300">
      {product.usage.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="mt-1 w-1.5 h-1.5 bg-[#f5a524] rounded-full" />
          {item}
        </li>
      ))}
    </ul>
  </div>
)}

          {/* CTA */}
          <div className="mt-6 rounded-xl border border-white/10 bg-[#0e0e0e] p-4">
            <div className="flex gap-3">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 px-6 py-3 rounded-lg border border-[#f5a524] text-[#f5a524] font-semibold"
              >
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 px-6 py-3 rounded-lg bg-[#f5a524] text-black font-semibold"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* FULLSCREEN IMAGE VIEW (SHOPIFY STYLE) */}
{/* FULLSCREEN IMAGE VIEW WITH SWIPE + ARROWS */}
{lightboxOpen && (
  <div className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center">

    {/* CLOSE AREA */}
    <button
      onClick={() => setLightboxOpen(false)}
      className="absolute top-6 right-6 text-white/80 hover:text-white text-2xl z-[1000]"
    >
      ✕
    </button>

    {/* SWIPABLE GALLERY */}
    <Swiper
      modules={[Navigation]}
      navigation
      initialSlide={lightboxIndex}
      spaceBetween={20}
      className="w-full max-w-5xl"
    >
      {product.images.map((img, idx) => (
        <SwiperSlide key={idx}>
          <img
            src={img}
            alt=""
            className="mx-auto max-h-[90vh] object-contain"
          />
        </SwiperSlide>
      ))}
    </Swiper>

  </div>
)}


    </main>
    
  );
}
