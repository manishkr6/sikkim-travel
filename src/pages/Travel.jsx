import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock, Users, Mountain, Search } from 'lucide-react'
import { districts } from '../data/districts'

export default function Travel() {
  const [search, setSearch] = useState('')

  const filtered = districts.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.tagline.toLowerCase().includes(search.toLowerCase()) ||
    d.capital.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-80 md:h-[500px] overflow-hidden">
        <img
          src="https://images.triptosikkim.com/destinations/tso-lhamo-lake-1.jpg"
          alt="Sikkim Districts"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/20 to-slate-950" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium mb-4">Explore India's Most Beautiful State</span>
          <h1 className="font-display text-5xl md:text-7xl text-white mb-4 leading-tight">
            Six <span className="gradient-text italic">Districts,</span>
            <br />Infinite Wonders
          </h1>
          <p className="font-accent text-xl text-white/60 italic max-w-2xl mb-8">
            From the high-altitude deserts of North Sikkim to the tropical valleys of the south — choose your adventure.
          </p>

          {/* Search Bar */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search districts..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-full pl-12 pr-6 py-4 text-white placeholder-white/40 font-body focus:outline-none focus:border-forest-500/60 focus:bg-white/15 transition-all"
            />
          </div>
        </div>
      </section>

      {/* Overview Stats */}
      <section className="py-12 bg-forest-900/10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Total Districts', value: '6' },
            { label: 'Total Attractions', value: '90+' },
            { label: 'Area', value: '7,096 km²' },
            { label: 'Altitude Range', value: '300–8,586m' },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="font-display text-2xl md:text-3xl text-white mb-1">{value}</div>
              <div className="font-body text-white/40 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Districts Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Mountain className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="font-body text-white/40">No districts match your search.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {filtered.map((district, i) => {
              const displayPlace = district.capital || district.name
              return (
              <Link
                key={district.id}
                to={`/travel/${district.slug}`}
                className="group block card-glass rounded-2xl overflow-hidden hover:border-forest-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-forest-500/10"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className={`relative ${i % 2 === 0 ? 'md:order-1' : 'md:order-2'} md:w-2/5 h-72 md:h-auto overflow-hidden`}>
                    <img
                      src={district.coverImage}
                      alt={district.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${district.color} opacity-20`} />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-950/80 hidden md:block" />
                    {/* District Number */}
                    <div className="absolute top-6 left-6 font-display text-7xl text-white/10 leading-none">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${i % 2 === 0 ? 'md:order-2' : 'md:order-1'} md:w-3/5 p-8 md:p-10 flex flex-col justify-center`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-body font-medium bg-gradient-to-r ${district.color} bg-opacity-20 text-white border border-white/20`}>
                        {district.capital}
                      </span>
                      <span className="font-body text-white/40 text-xs">{district.area}</span>
                    </div>

                    <h2 className="font-display text-3xl md:text-4xl text-white mb-2 group-hover:text-forest-400 transition-colors">{displayPlace}</h2>
                    <p className="font-accent text-lg text-gold-400/80 italic mb-4">{district.tagline}</p>
                    <p className="font-body text-white/50 leading-relaxed mb-6 line-clamp-3">{district.description}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center card-glass rounded-xl p-3">
                        <Mountain className="w-4 h-4 text-forest-400 mx-auto mb-1" />
                        <div className="font-body text-white/70 text-sm font-medium">{district.altitude}</div>
                        <div className="font-body text-white/30 text-xs">Altitude</div>
                      </div>
                      <div className="text-center card-glass rounded-xl p-3">
                        <Users className="w-4 h-4 text-forest-400 mx-auto mb-1" />
                        <div className="font-body text-white/70 text-sm font-medium">{district.population}</div>
                        <div className="font-body text-white/30 text-xs">Population</div>
                      </div>
                      <div className="text-center card-glass rounded-xl p-3">
                        <MapPin className="w-4 h-4 text-forest-400 mx-auto mb-1" />
                        <div className="font-body text-white/70 text-sm font-medium">{district.attractions.length}</div>
                        <div className="font-body text-white/30 text-xs">Attractions</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-white/40 text-sm font-body">
                        <Clock className="w-4 h-4 text-forest-400" />
                        Best: {district.bestTime}
                      </div>
                      <span className="inline-flex items-center gap-2 text-forest-400 font-body font-medium text-sm group-hover:gap-3 transition-all">
                        Explore <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* Travel Tips CTA */}
      <section className="py-16 bg-gradient-to-br from-forest-900/30 to-slate-900 border-t border-white/10">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h3 className="font-display text-3xl text-white mb-4">Not Sure Where to Start?</h3>
          <p className="font-body text-white/50 mb-8">
            Our travel experts know every corner of Sikkim. Tell us your interests, duration, and budget — we'll craft the perfect itinerary.
          </p>
          <Link to="/contact" className="btn-primary">
            Get Personalized Advice <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
