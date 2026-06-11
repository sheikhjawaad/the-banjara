import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import ComingSoon from "../components/ComingSoon";
import { stateDescriptions } from "../data/stateDescriptions";

export default function StateProducts() {
  const { slug } = useParams();

  const filteredProducts = products.filter(
    (p) => p.stateSlug === slug
  );

  const description = stateDescriptions[slug];

  return (
    <main className="min-h-screen bg-black text-white px-4 pt-24 pb-20">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <h1 className="text-2xl font-semibold mb-1 capitalize">
          Products from {slug} Chapter of Banjara
        </h1>

        {/* 🔽 STATE DESCRIPTION */}
{description && (
  <div className="mt-4 mb-6 space-y-2 sm:space-y-3 md:space-y-4">
    {description.split("\n\n").map((para, index) => (
      <p
        key={index}
        className="
          text-[12px] sm:text-[13px] md:text-[14.5px]
          text-gray-400
          leading-[1.50] sm:leading-[1.7] md:leading-[1.]
          tracking-[0.01em]
          max-w-full
        "
      >
        {para}
      </p>
    ))}
  </div>
)}



        {/* PRODUCTS */}
        {filteredProducts.length === 0 ? (
          <ComingSoon stateName={slug} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
