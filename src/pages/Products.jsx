import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { products, productCategories } from "../data/content";

function ProductCard({ product }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1560066984-138daaa0ad8e?w=600&h=400&fit=crop&q=80"; }}
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gold-600 text-xs font-medium px-2.5 py-1 rounded-full">
          {product.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-base font-semibold text-gray-900 mb-1.5 leading-snug">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-cream-200">
          <span className="font-semibold text-gold-600">
            LKR {product.price.toLocaleString()}
          </span>
          <button className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-gold-500 transition-colors">
            <ShoppingBag size={13} />
            Enquire
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-3">
          Retail Collection
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
          Our Products
        </h1>
        <p className="text-white/70 max-w-xl mx-auto leading-relaxed">
          Take the salon experience home. Professionally curated hair, skin, and nail products used and trusted by our stylists.
        </p>
      </section>

      {/* Filter */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white/90 backdrop-blur-md border-b border-cream-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto scrollbar-none">
          {productCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
                active === cat
                  ? "bg-gold-500 text-white shadow-sm"
                  : "bg-cream-100 text-gray-600 hover:bg-cream-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <p className="text-gray-400 text-sm mb-8">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          {active !== "All" ? ` in ${active}` : ""}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Info Banner */}
      <section className="py-12 px-4 bg-cream-200 text-center">
        <p className="text-gray-600 mb-4 max-w-xl mx-auto">
          All products are available in-salon. Contact us to check availability or place an order.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-2.5 border border-gold-500 text-gold-600 font-medium rounded-full hover:bg-gold-500 hover:text-white transition-colors text-sm"
        >
          Contact Us <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  );
}
