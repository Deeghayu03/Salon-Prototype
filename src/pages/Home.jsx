import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Award, Clock, Phone } from "lucide-react";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import { services, salonInfo } from "../data/content";

const featured = services.filter((s) => s.featured);

const reasons = [
  {
    icon: <Sparkles size={24} className="text-gold-500" />,
    title: "Premium Products Only",
    desc: "We use top-tier professional brands for every service — your hair and skin deserve the best.",
  },
  {
    icon: <Award size={24} className="text-gold-500" />,
    title: "Award-Winning Stylists",
    desc: "Our team brings global expertise to Colombo, trained at international academies.",
  },
  {
    icon: <Clock size={24} className="text-gold-500" />,
    title: "7 Days a Week",
    desc: "Open every day including Sundays so you can book whenever suits your schedule.",
  },
  {
    icon: <Phone size={24} className="text-gold-500" />,
    title: "Easy Appointments",
    desc: "Book online, by phone, or on WhatsApp — we confirm within 2 hours.",
  },
];

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Featured Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cream-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-sm font-medium tracking-widest uppercase mb-2">
              What We Offer
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
              Featured Services
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              From transformative hair colour to bridal glamour, discover our most-loved services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-gold-600 font-medium hover:text-gold-700 transition-colors group"
            >
              View All Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-sm font-medium tracking-widest uppercase mb-2">
              The Premier Difference
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-gray-900">
              Why Colombo Chooses Us
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="text-center p-6 rounded-2xl bg-cream-100 hover:shadow-md transition-shadow duration-200"
              >
                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mx-auto mb-4">
                  {icon}
                </div>
                <h3 className="font-serif text-lg font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
            Ready for Your Transformation?
          </h2>
          <p className="text-white/80 text-lg mb-8 leading-relaxed">
            Book your appointment today and let our expert team create the look you've always dreamed of.
          </p>
          <Link
            to="/appointment"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 text-white font-medium rounded-full hover:bg-gold-600 transition-colors text-base shadow-lg"
          >
            Book Your Appointment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-cream-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="font-serif text-xl font-semibold text-gray-900 mb-1">Visit Us</p>
            <p className="text-gray-500 text-sm">{salonInfo.address}</p>
          </div>
          <div>
            <p className="font-serif text-xl font-semibold text-gray-900 mb-1">Call Us</p>
            <a href={`tel:${salonInfo.phone}`} className="text-gold-600 text-sm hover:underline">
              {salonInfo.phone}
            </a>
          </div>
          <div>
            <p className="font-serif text-xl font-semibold text-gray-900 mb-1">Open Today</p>
            <p className="text-gray-500 text-sm">{salonInfo.hours.weekdays}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
