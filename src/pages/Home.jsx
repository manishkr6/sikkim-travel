import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, MapPin, Clock, Users, ChevronDown, Mountain, Compass, Shield, Heart } from 'lucide-react'
import { districts } from '../data/districts'

const stats = [
  { value: '6', label: 'Districts', icon: MapPin },
  { value: '100+', label: 'Attractions', icon: Mountain },
  { value: '4.9', label: 'Avg Rating', icon: Star },
  { value: '5000+', label: 'Happy Travelers', icon: Users },
]

const features = [
  {
    icon: Compass,
    title: 'Expert Local Guidance',
    desc: 'Our team of certified Sikkimese guides bring decades of experience navigating the hidden trails and cultural nuances of the Himalayas.',
  },
  {
    icon: Shield,
    title: 'Safe & Responsible Travel',
    desc: 'We prioritize your safety with comprehensive travel insurance, emergency protocols, and strong environmental responsibility practices.',
  },
  {
    icon: Heart,
    title: 'Authentic Experiences',
    desc: 'Deep connections with local communities ensure your journey goes beyond tourism to create genuine cultural exchanges and memories.',
  },
]

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    text: 'Sikkim Unveiled gave us the most magical experience of our lives. From Gurudongmar Lake to the monasteries of Pelling — every detail was perfect.',
    rating: 5,
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'James Mitchell',
    location: 'London, UK',
    text: 'As a solo traveller, I was nervous but the team made everything seamless. The North Sikkim trip was beyond words — Yumthang Valley left me speechless.',
    rating: 5,
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Ananya Krishnan',
    location: 'Bangalore',
    text: 'The attention to detail and the quality of accommodation was exceptional. The cultural experiences in the monasteries were deeply moving.',
    rating: 5,
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
]

function FadeInSection({ children, className = '', delay = 0 }) {
  const [visible, setVisible] = useState(false)
  const ref = React.useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

export default function Home() {
  const [currentHero, setCurrentHero] = useState(0)
  const heroImages = [
    'https://i.pinimg.com/736x/80/bb/ac/80bbac0f2981e85796dffaf11b100e15.jpg',
    'https://i.pinimg.com/736x/2b/d7/20/2bd720bc18f3fab130f99bf4443e5eb8.jpg',
    'https://i.pinimg.com/736x/2e/54/71/2e5471c0d683e22cd1f7ea20719e65df.jpg',
  ]

  useEffect(() => {
    const t = setInterval(() => setCurrentHero(c => (c + 1) % heroImages.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] overflow-hidden hero-bg">
        {/* Background Images */}
        {heroImages.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === currentHero ? 1 : 0 }}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/30 to-slate-950" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 pt-20 pb-32">
          <div className="inline-flex items-center gap-2 bg-forest-500/20 border border-forest-500/40 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-forest-400 animate-pulse" />
            <span className="font-body text-forest-400 text-sm font-medium">India's Most Pristine State</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white leading-tight mb-6 max-w-5xl">
            Discover the
            <span className="block gradient-text italic">Himalayan Jewel</span>
          </h1>

          <p className="font-accent text-xl sm:text-2xl text-white/70 max-w-2xl mb-10 italic leading-relaxed">
            Where snow-capped peaks meet ancient monasteries, and every valley holds a story waiting to be told.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/travel" className="btn-primary text-base px-8 py-4">
              Explore Districts <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/contact" className="btn-outline text-base px-8 py-4">
              Plan My Journey
            </Link>
          </div>

          {/* Hero Indicators */}
          <div className="flex gap-2 mt-12">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentHero(i)}
                className={`transition-all duration-300 rounded-full ${i === currentHero ? 'w-8 h-2 bg-forest-400' : 'w-2 h-2 bg-white/30'}`}
              />
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-body text-white/40 text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5 text-white/40" />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-forest-900/20 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label, icon: Icon }, i) => (
              <FadeInSection key={label} delay={i * 100} className="text-center">
                <Icon className="w-6 h-6 text-forest-400 mx-auto mb-3" />
                <div className="font-display text-3xl md:text-4xl text-white mb-1">{value}</div>
                <div className="font-body text-white/50 text-sm">{label}</div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Districts Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium">Explore All Regions</span>
            <h2 className="section-heading mt-3 mb-4">Six <span className="gradient-text">Extraordinary</span> Districts</h2>
            <p className="font-body text-white/50 max-w-2xl mx-auto leading-relaxed">
              Each district of Sikkim has its own distinct character, landscapes, and cultural soul. Pick your adventure.
            </p>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {districts.map((district, i) => {
            const displayPlace = district.capital || district.name
            return (
            <FadeInSection key={district.id} delay={i * 80}>
              <Link
                to={`/travel/${district.slug}`}
                className="place-card group block rounded-2xl overflow-hidden border border-white/10 hover:border-forest-500/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-forest-500/10"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={district.coverImage}
                    alt={district.name}
                    className="w-full h-full object-cover transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${district.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                  <div className="place-card-overlay absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300">
                    <span className="bg-forest-500 text-white font-body font-medium px-5 py-2 rounded-full flex items-center gap-2">
                      Explore <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-xl text-white">{displayPlace}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-forest-400" />
                        <span className="font-body text-white/50 text-xs">{district.capital}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-forest-500/20 border border-forest-500/30 rounded-full px-2 py-1">
                      <Clock className="w-3 h-3 text-forest-400" />
                      <span className="font-body text-forest-400 text-xs">{district.bestTime.split(' ')[0]}</span>
                    </div>
                  </div>
                  <p className="font-body text-white/50 text-sm leading-relaxed line-clamp-2">{district.description}</p>
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
                    <span className="font-body text-white/40 text-xs">{district.attractions.length} Attractions</span>
                    <span className="font-body text-white/40 text-xs">{district.altitude}</span>
                  </div>
                </div>
              </Link>
            </FadeInSection>
            )
          })}
        </div>

        <FadeInSection className="text-center mt-12">
          <Link to="/travel" className="btn-outline">
            View All Districts <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeInSection>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-forest-900/10 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium">Why Sikkim Unveiled</span>
            <h2 className="section-heading mt-3">Travel With <span className="gradient-text">Confidence</span></h2>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <FadeInSection key={title} delay={i * 120}>
                <div className="card-glass p-8 rounded-2xl text-center hover:bg-white/10 transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-forest-500/30 to-forest-700/30 border border-forest-500/30 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-forest-400" />
                  </div>
                  <h3 className="font-display text-xl text-white mb-3">{title}</h3>
                  <p className="font-body text-white/50 text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeInSection className="text-center mb-16">
          <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium">Traveler Stories</span>
          <h2 className="section-heading mt-3">What Our Guests <span className="gradient-text">Say</span></h2>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <FadeInSection key={t.name} delay={i * 100}>
              <div className="card-glass p-8 rounded-2xl hover:bg-white/10 transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-gold-400 fill-current" />
                  ))}
                </div>
                <p className="font-accent text-white/70 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-forest-500/50" />
                  <div>
                    <div className="font-body font-medium text-white text-sm">{t.name}</div>
                    <div className="font-body text-white/40 text-xs">{t.location}</div>
                  </div>
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900 to-forest-950" />
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'url("https://etripto.in/uploads/0000/96/2023/04/29/snow-covered-yumthang-valley.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <FadeInSection>
            <h2 className="font-display text-4xl md:text-6xl text-white mb-6 leading-tight">
              Ready to Experience <span className="text-gold-400 italic">Sikkim?</span>
            </h2>
            <p className="font-body text-white/60 text-lg mb-10 max-w-2xl mx-auto">
              Let us craft your perfect Himalayan adventure. From permit arrangements to curated itineraries, we handle everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-base px-8 py-4">
                Start Planning <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/travel" className="btn-outline text-base px-8 py-4">
                Browse All Districts
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  )
}
