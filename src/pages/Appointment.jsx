import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle, Loader2, Calendar, User, Phone, Mail, MessageSquare, Scissors } from "lucide-react";
import { serviceDropdownOptions } from "../data/content";

// TODO: Replace these with your actual EmailJS credentials from https://emailjs.com
// Add them to your .env file:
//   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
//   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
//   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  message: "",
};

export default function Appointment() {
  const formRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    // Guard: don't make real API call if keys are missing
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      // TODO: Remove this simulation block once real EmailJS keys are added
      setTimeout(() => {
        setStatus("success");
        setForm(initialForm);
      }, 1000);
      return;
    }

    try {
      // TODO: Ensure your EmailJS template uses these variable names:
      //   {{from_name}}, {{from_phone}}, {{from_email}}, {{service}}, {{preferred_date}}, {{message}}
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or call us directly.");
    }
  };

  const inputClass =
    "w-full bg-cream-50 border border-cream-300 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-shadow";

  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold-400 text-sm font-medium tracking-widest uppercase mb-3">
          Reserve Your Visit
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
          Book an Appointment
        </h1>
        <p className="text-white/70 max-w-md mx-auto leading-relaxed">
          Fill out the form below and we'll confirm your appointment within 2 hours.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Scissors size={18} className="text-gold-500" />
                <h3 className="font-serif text-lg font-semibold text-gray-900">What to Expect</h3>
              </div>
              <ol className="space-y-3 text-sm text-gray-600">
                {[
                  "Fill in your details and preferred service",
                  "We'll confirm via phone or email within 2 hours",
                  "Arrive 5 minutes early for your appointment",
                  "Enjoy your Premier Salon experience",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-gold-100 text-gold-600 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-gold-500 rounded-2xl p-6 text-white">
              <h3 className="font-serif text-lg font-semibold mb-2">Prefer to Call?</h3>
              <p className="text-white/80 text-sm mb-3">Our team is available 7 days a week.</p>
              <a href="tel:+94112345678" className="font-semibold text-white hover:underline">
                +94 11 234 5678
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {status === "success" ? (
              <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-12 text-center">
                <CheckCircle size={52} className="text-green-500 mx-auto mb-4" />
                <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-3">
                  Request Received!
                </h2>
                <p className="text-gray-500 leading-relaxed max-w-sm mx-auto">
                  Thank you! We'll confirm your appointment shortly. Check your email or phone for our response.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 px-6 py-2.5 bg-gold-500 text-white rounded-full text-sm font-medium hover:bg-gold-600 transition-colors"
                >
                  Book Another
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-sm p-5 sm:p-8 space-y-5"
              >
                <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-2">
                  Your Details
                </h2>

                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      <span className="flex items-center gap-1">
                        <User size={12} /> Full Name *
                      </span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Nishani Fernando"
                      value={form.fullName}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      <span className="flex items-center gap-1">
                        <Phone size={12} /> Phone Number *
                      </span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+94 77 123 4567"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    <span className="flex items-center gap-1">
                      <Mail size={12} /> Email Address *
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Service + Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      <span className="flex items-center gap-1">
                        <Scissors size={12} /> Service *
                      </span>
                    </label>
                    <select
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="" disabled>Select a service…</option>
                      {serviceDropdownOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> Preferred Date *
                      </span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={form.date}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    <span className="flex items-center gap-1">
                      <MessageSquare size={12} /> Additional Notes
                    </span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Any preferences, allergies, or special requests…"
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Error */}
                {status === "error" && (
                  <p className="text-red-500 text-sm bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gold-500 text-white font-medium rounded-full hover:bg-gold-600 disabled:opacity-60 transition-colors text-base shadow-sm"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Request Appointment"
                  )}
                </button>

                <p className="text-center text-xs text-gray-400">
                  We'll confirm within 2 hours during business hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
