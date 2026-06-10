import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=85')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
            <Star size={12} fill="currentColor" className="text-gold-400" />
            Colombo&apos;s Premier Beauty Destination
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Where Beauty
            <span className="block italic text-gold-300">Meets Elegance</span>
          </h1>

          <p className="text-lg text-white/80 leading-relaxed mb-10 font-light">
            Experience luxury hair, nail, and beauty services tailored to you — in the heart of Colombo. Our expert stylists craft looks that inspire confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/appointment"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gold-500 text-white font-medium rounded-full hover:bg-gold-600 transition-colors duration-200 shadow-lg shadow-gold-900/20 text-base"
            >
              Book an Appointment
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white border border-white/30 font-medium rounded-full hover:bg-white/20 transition-colors duration-200 text-base"
            >
              Explore Services
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 mt-12">
            {[
              { value: "10+", label: "Years Experience" },
              { value: "5,000+", label: "Happy Clients" },
              { value: "30+", label: "Expert Stylists" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-serif text-3xl font-bold text-gold-300">{value}</p>
                <p className="text-white/70 text-sm mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream-100 to-transparent" />
    </section>
  );
}
