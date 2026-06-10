import { Link } from "react-router-dom";
import {
  MapPin, Phone, Mail, Clock, Camera, Globe,
  MessageCircle, ArrowRight,
} from "lucide-react";
import { salonInfo } from "../data/content";

export default function Contact() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-3">
          Get In Touch
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
          Contact Us
        </h1>
        <p className="text-white/70 max-w-md mx-auto leading-relaxed">
          We'd love to hear from you. Reach out to book, enquire, or just say hello.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info Column */}
          <div className="space-y-8">
            {/* Address */}
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-5">
                Find Us
              </h2>
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800">Premier Salon</p>
                    <p className="text-sm">{salonInfo.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gold-500 shrink-0" />
                  <div className="text-sm space-y-0.5">
                    <a href={`tel:${salonInfo.phone}`} className="block hover:text-gold-600 transition-colors">
                      {salonInfo.phone}
                    </a>
                    <a href={`tel:${salonInfo.mobile}`} className="block hover:text-gold-600 transition-colors">
                      {salonInfo.mobile}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gold-500 shrink-0" />
                  <a href={`mailto:${salonInfo.email}`} className="text-sm hover:text-gold-600 transition-colors">
                    {salonInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-5">
                Opening Hours
              </h2>
              <div className="space-y-3 text-sm text-gray-600">
                {[
                  salonInfo.hours.weekdays,
                  salonInfo.hours.saturday,
                  salonInfo.hours.sunday,
                ].map((h) => (
                  <div key={h} className="flex items-center gap-3">
                    <Clock size={16} className="text-gold-500 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-5">
                Follow Us
              </h2>
              <div className="flex flex-wrap gap-3">
                <a
                  href={salonInfo.socials.instagram}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Camera size={16} />
                  Instagram
                </a>
                <a
                  href={salonInfo.socials.facebook}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  <Globe size={16} />
                  Facebook
                </a>
                <a
                  href={salonInfo.socials.whatsapp}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map + CTA Column */}
          <div className="space-y-8">
            {/* Map */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div className="aspect-[4/3] bg-cream-200 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin size={40} className="text-gold-500 mx-auto mb-3" />
                  <p className="font-serif text-lg font-semibold text-gray-800 mb-1">
                    Premier Salon Colombo
                  </p>
                  <p className="text-gray-500 text-sm">{salonInfo.address}</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-sm text-gold-600 hover:underline font-medium"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Book CTA */}
            <div className="bg-gray-900 rounded-2xl p-8 text-center">
              <h3 className="font-serif text-2xl font-semibold text-white mb-3">
                Ready to Book?
              </h3>
              <p className="text-white/70 text-sm mb-6">
                Use our online booking form and we'll confirm your appointment within 2 hours.
              </p>
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 px-7 py-3 bg-gold-500 text-white font-medium rounded-full hover:bg-gold-600 transition-colors"
              >
                Book Appointment <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
