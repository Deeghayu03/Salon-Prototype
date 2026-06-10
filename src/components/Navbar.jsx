import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Scissors } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/mens", label: "Men's" },
  { to: "/womens", label: "Women's" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive
        ? "text-gold-500 border-b-2 border-gold-400 pb-0.5"
        : "text-gray-700 hover:text-gold-500"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Scissors
              size={22}
              className="text-gold-500 group-hover:rotate-12 transition-transform duration-300"
            />
            <span className="font-serif text-xl font-semibold text-gray-900 tracking-wide">
              Premier Salon
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Book Now + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              to="/appointment"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-gold-500 text-white text-sm font-medium rounded-full hover:bg-gold-600 transition-colors duration-200 shadow-sm"
            >
              Book Now
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-gold-500 hover:bg-cream-200 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 border-t border-cream-200" : "max-h-0"
        } bg-white/95 backdrop-blur-md`}
      >
        <nav className="flex flex-col px-4 py-4 gap-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-base font-medium py-1.5 border-b border-cream-200 last:border-0 transition-colors ${
                  isActive ? "text-gold-500" : "text-gray-700"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/appointment"
            onClick={() => setOpen(false)}
            className="mt-2 text-center px-5 py-2.5 bg-gold-500 text-white text-sm font-medium rounded-full hover:bg-gold-600 transition-colors"
          >
            Book Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
