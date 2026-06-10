import { Link } from "react-router-dom";
import { ArrowRight, Scissors } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { mensServices } from "../data/content";

export default function Mens() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1400&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-medium px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase">
            <Scissors size={12} />
            Grooming &amp; Style
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Men's Services
          </h1>
          <p className="text-white/70 max-w-lg mx-auto leading-relaxed">
            Precision cuts, hot shaves, and grooming rituals designed exclusively for the modern gentleman.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl font-semibold text-gray-900 mb-2">
            The Gentleman's Menu
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-sm">
            All prices are starting rates. Final price may vary based on hair length, density, and service customisation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mensServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="mx-4 sm:mx-6 lg:mx-8 mb-16 rounded-3xl overflow-hidden">
        <div
          className="relative py-16 px-8 text-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gray-900/65 rounded-3xl" />
          <div className="relative z-10">
            <p className="text-gold-400 text-xs font-medium tracking-widest uppercase mb-3">
              Special Offer
            </p>
            <h2 className="font-serif text-3xl font-semibold text-white mb-3">
              Haircut &amp; Beard Combo
            </h2>
            <p className="text-white/70 mb-2">Complete grooming in one session</p>
            <p className="font-serif text-4xl text-gold-400 font-bold mb-6">LKR 2,200</p>
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 px-7 py-3 bg-gold-500 text-white font-medium rounded-full hover:bg-gold-600 transition-colors"
            >
              Book Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
