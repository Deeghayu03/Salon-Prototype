import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ServiceCard({ service, compact = false }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1560066984-138daaa0ad8e?w=600&h=400&fit=crop&q=80"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {service.category && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gold-600 text-xs font-medium px-2.5 py-1 rounded-full">
            {service.category}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-lg font-semibold text-gray-900 mb-2 leading-snug">
          {service.name}
        </h3>
        {!compact && (
          <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
            {service.description}
          </p>
        )}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-cream-200">
          <span className="font-semibold text-gold-600 text-base">
            from LKR {service.price.toLocaleString()}
          </span>
          <Link
            to="/appointment"
            className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-gold-500 transition-colors group/btn"
          >
            Book
            <ArrowRight
              size={13}
              className="group-hover/btn:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
