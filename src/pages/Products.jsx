import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <main id="products-grid" className="min-h-screen bg-black text-white pt-24 px-4 mb-24">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
          All Products
        </h1>

        <p className="text-gray-400 text-center mb-12 max-w-3xl mx-auto">
          Discover authentic handcrafted products from artisans across all 29
          states of India.
        </p>

<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">




          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </main>
  );
}
