import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { services, serviceCategories } from "../data/content";

export default function Services() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-3">
          What We Offer
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
          Our Services
        </h1>
        <p className="text-white/70 max-w-xl mx-auto leading-relaxed">
          From a simple trim to a full bridal package — every service is delivered with precision, luxury, and care.
        </p>
      </section>

      {/* Filter */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white/90 backdrop-blur-md border-b border-cream-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex gap-2 overflow-x-auto scrollbar-none">
          {serviceCategories.map((cat) => (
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
          Showing {filtered.length} service{filtered.length !== 1 ? "s" : ""}
          {active !== "All" ? ` in ${active}` : ""}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 bg-cream-200 text-center">
        <h2 className="font-serif text-3xl font-semibold text-gray-900 mb-3">
          Ready to Book?
        </h2>
        <p className="text-gray-500 mb-6">
          Reserve your appointment online or give us a call.
        </p>
        <Link
          to="/appointment"
          className="inline-flex items-center gap-2 px-7 py-3 bg-gold-500 text-white font-medium rounded-full hover:bg-gold-600 transition-colors shadow-sm"
        >
          Book Appointment <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
