import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20 ">
      <h2 className="text-3xl font-bold text-white text-center mb-8">
        Featured Products
      </h2>

      <p className="text-gray-400 max-w-4xl text-center mx-auto mb-12">
        Handpicked traditional crafts that tell the story of India's rich
        cultural heritage
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
        {products.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/products"
          className="bg-[#f5a524] text-black px-8 py-3 rounded-full"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}
