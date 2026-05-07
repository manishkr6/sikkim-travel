import React from 'react'
import { Link } from 'react-router-dom'
import { Mountain, Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center">
                <Mountain className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-display text-white text-xl block">Sikkim</span>
                <span className="font-body text-forest-400 text-xs tracking-widest uppercase">Unveiled</span>
              </div>
            </Link>
            <p className="font-body text-white/50 text-sm leading-relaxed mb-6">
              Your complete guide to the Himalayan jewel of India. Discover pristine landscapes, ancient monasteries, and vibrant cultures.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-forest-400 hover:border-forest-500/50 transition-all duration-300">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white text-lg mb-6">Explore</h4>
            <ul className="space-y-3">
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About Sikkim' },
                { path: '/services', label: 'Our Services' },
                { path: '/travel', label: 'Travel Guide' },
                { path: '/contact', label: 'Contact Us' },
              ].map(({ path, label }) => (
                <li key={path}>
                  <Link to={path} className="flex items-center gap-2 text-white/50 hover:text-forest-400 font-body text-sm transition-colors group">
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Districts */}
          <div>
            <h4 className="font-display text-white text-lg mb-6">Districts</h4>
            <ul className="space-y-3">
              {[
                { slug: 'east-sikkim', name: 'East Sikkim' },
                { slug: 'west-sikkim', name: 'West Sikkim' },
                { slug: 'north-sikkim', name: 'North Sikkim' },
                { slug: 'south-sikkim', name: 'South Sikkim' },
                { slug: 'pakyong', name: 'Pakyong' },
                { slug: 'soreng', name: 'Soreng' },
              ].map(({ slug, name }) => (
                <li key={slug}>
                  <Link to={`/travel/${slug}`} className="flex items-center gap-2 text-white/50 hover:text-forest-400 font-body text-sm transition-colors group">
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white text-lg mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-forest-400 mt-1 shrink-0" />
                <span className="font-body text-white/50 text-sm">MG Marg, Gangtok, Sikkim 737101, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-forest-400 shrink-0" />
                <span className="font-body text-white/50 text-sm">+91 98320 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-forest-400 shrink-0" />
                <span className="font-body text-white/50 text-sm">hello@sikkimunveiled.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/30 text-sm">
            © {new Date().getFullYear()} Sikkim Unveiled. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map(item => (
              <a key={item} href="#" className="font-body text-white/30 hover:text-white/60 text-sm transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
