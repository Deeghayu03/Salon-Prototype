import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { womensServices } from "../data/content";

export default function Womens() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560869713-7d0a29430803?w=1400&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gray-900/65" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-medium px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            <Sparkles size={12} />
            Beauty &amp; Wellness
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Women's Services
          </h1>
          <p className="text-white/70 max-w-lg mx-auto leading-relaxed">
            A complete menu of hair, nail, skin, and beauty treatments crafted for the modern woman.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl font-semibold text-gray-900 mb-2">
            Full Beauty Menu
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm">
            Prices are starting rates and may vary by hair length and complexity. Consultations available.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {womensServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Bridal Banner */}
      <section className="mx-4 sm:mx-6 lg:mx-8 mb-16 rounded-3xl overflow-hidden">
        <div
          className="relative py-16 px-8 text-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        >
          <div className="absolute inset-0 bg-gray-900/60 rounded-3xl" />
          <div className="relative z-10">
            <p className="text-gold-400 text-xs font-medium tracking-widest uppercase mb-3">
              Special Packages
            </p>
            <h2 className="font-serif text-3xl font-semibold text-white mb-3">
              Bridal Beauty Packages
            </h2>
            <p className="text-white/70 mb-2 max-w-md mx-auto">
              Make your day unforgettable with our all-inclusive bridal packages — hair, makeup, nails, and more.
            </p>
            <p className="font-serif text-2xl text-gold-400 font-bold mb-6">
              Starting from LKR 45,000
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gold-500 text-white font-medium rounded-full hover:bg-gold-600 transition-colors"
              >
                Book Consultation <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-7 py-3 bg-white/15 border border-white/30 text-white font-medium rounded-full hover:bg-white/25 transition-colors"
              >
                View All Packages
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
