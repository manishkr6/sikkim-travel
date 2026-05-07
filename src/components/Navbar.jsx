import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Mountain } from "lucide-react";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/services", label: "Services" },
  { path: "/travel", label: "Travel" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-slate-950/95 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center shadow-lg shadow-forest-500/30 group-hover:scale-105 transition-transform">
              <Mountain className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display text-white text-lg leading-none block">
                Sikkim
              </span>
              <span className="font-body text-forest-400 text-xs tracking-widest uppercase leading-none">
                Unveiled
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`relative px-4 py-2 font-body text-sm font-medium rounded-full transition-all duration-300 ${
                  location.pathname === path ||
                  (path !== "/" && location.pathname.startsWith(path))
                    ? "text-white bg-forest-500/20 border border-forest-500/40"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {label}
                {(location.pathname === path ||
                  (path !== "/" && location.pathname.startsWith(path))) && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-forest-400 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-forest-500 to-forest-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-forest-500/20 transition duration-300 hover:from-forest-400 hover:to-forest-300"
          >
            Plan Your Trip
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${open ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"}`}
        >
          <div className="bg-slate-900/95 backdrop-blur-md rounded-2xl border border-white/10 p-4 space-y-1">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`block px-4 py-3 rounded-xl font-body font-medium transition-all ${
                  location.pathname === path
                    ? "text-white bg-forest-500/20 border border-forest-500/30"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block rounded-full bg-gradient-to-r from-forest-500 to-forest-400 px-5 py-2 text-sm font-semibold text-white text-center shadow-lg shadow-forest-500/20 transition duration-300 hover:from-forest-400 hover:to-forest-300 mt-3"
            >
              Plan Your Trip
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
