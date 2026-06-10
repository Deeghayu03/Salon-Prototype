import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Scissors, Camera, Globe } from "lucide-react";
import { salonInfo } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Scissors size={20} className="text-gold-400" />
              <span className="font-serif text-xl text-white font-semibold">Premier Salon</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Colombo's premier destination for luxury hair, beauty, and wellness services. Where every visit is an indulgence.
            </p>
            <div className="flex gap-3">
              <a
                href={salonInfo.socials.instagram}
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gold-500 flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <Camera size={16} className="text-white" />
              </a>
              <a
                href={salonInfo.socials.facebook}
                className="w-9 h-9 rounded-full bg-gray-800 hover:bg-gold-500 flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <Globe size={16} className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-white text-lg mb-5">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Home", "/"],
                ["Services", "/services"],
                ["Products", "/products"],
                ["Men's Services", "/mens"],
                ["Women's Services", "/womens"],
                ["Contact", "/contact"],
                ["Book Appointment", "/appointment"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="hover:text-gold-400 transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif text-white text-lg mb-5">Opening Hours</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <Clock size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <span>{salonInfo.hours.weekdays}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <span>{salonInfo.hours.saturday}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <span>{salonInfo.hours.sunday}</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-white text-lg mb-5">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-gold-400 mt-0.5 shrink-0" />
                <span>{salonInfo.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <a href={`tel:${salonInfo.phone}`} className="hover:text-gold-400 transition-colors">
                  {salonInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <a href={`tel:${salonInfo.mobile}`} className="hover:text-gold-400 transition-colors">
                  {salonInfo.mobile}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-gold-400 shrink-0" />
                <a href={`mailto:${salonInfo.email}`} className="hover:text-gold-400 transition-colors">
                  {salonInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Premier Salon Colombo. All rights reserved.</p>
          <p>Crafted with care for beauty.</p>
        </div>
      </div>
    </footer>
  );
}
