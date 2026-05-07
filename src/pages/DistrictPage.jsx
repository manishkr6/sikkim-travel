import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, MapPin, Clock, Users, Mountain, ChevronDown, ChevronUp,
  Bed, Lightbulb, Calendar, HelpCircle, ArrowRight, Star, Camera
} from 'lucide-react'
import { getDistrictBySlug } from '../data/districts'

function PlaceCard({ place, index }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="place-card group card-glass rounded-2xl overflow-hidden hover:border-forest-500/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest-500/10">
      <div className="relative h-52 overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <div className="place-card-overlay absolute inset-0 bg-forest-500/10 transition-opacity duration-300" />
        <div className="absolute top-3 left-3">
          <span className="bg-forest-500/90 backdrop-blur-sm text-white text-xs font-body font-medium px-3 py-1 rounded-full">
            {place.category}
          </span>
        </div>
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
          <Camera className="w-4 h-4 text-white/60" />
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-display text-lg text-white leading-tight">{place.name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3 text-forest-400" />
            <span className="font-body text-white/60 text-xs">{place.distance}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <p className={`font-body text-white/60 text-sm leading-relaxed ${expanded ? '' : 'line-clamp-2'}`}>
          {place.description}
        </p>
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 flex items-center gap-1 text-forest-400 text-xs font-body font-medium hover:text-forest-300 transition-colors"
        >
          {expanded ? <><ChevronUp className="w-3 h-3" /> Show less</> : <><ChevronDown className="w-3 h-3" /> Read more</>}
        </button>
      </div>
    </div>
  )
}

function AccordionItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`card-glass rounded-xl overflow-hidden transition-all duration-300 ${open ? 'bg-white/10' : ''}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className="font-body font-medium text-white pr-4 text-sm md:text-base">{question}</span>
        <span className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center shrink-0 transition-all duration-300 ${open ? 'bg-forest-500 border-forest-500 rotate-180' : ''}`}>
          <ChevronDown className="w-4 h-4 text-white" />
        </span>
      </button>
      <div className={`transition-all duration-300 overflow-hidden ${open ? 'max-h-96' : 'max-h-0'}`}>
        <p className="font-body text-white/60 text-sm leading-relaxed px-5 pb-5">{answer}</p>
      </div>
    </div>
  )
}

export default function DistrictPage() {
  const { districtSlug } = useParams()
  const navigate = useNavigate()
  const district = getDistrictBySlug(districtSlug)
  const [activeTab, setActiveTab] = useState('attractions')
  const [filterCategory, setFilterCategory] = useState('All')

  useEffect(() => {
    if (!district) return

    const observerOptions = {
      root: null,
      rootMargin: '-120px 0px -60% 0px',
      threshold: 0
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    const sectionIds = ['attractions', 'accommodation', 'tips', 'festivals', 'faq']
    
    // Slight delay to ensure DOM elements are rendered
    const timeoutId = setTimeout(() => {
      sectionIds.forEach((id) => {
        const element = document.getElementById(id)
        if (element) observer.observe(element)
      })
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [district])

  if (!district) {
    return (
      <div className="pt-32 text-center px-4">
        <h2 className="font-display text-3xl text-white mb-4">District Not Found</h2>
        <Link to="/travel" className="btn-primary">Back to Travel</Link>
      </div>
    )
  }

  const categories = ['All', ...new Set(district.attractions.map(a => a.category))]
  const filteredAttractions = filterCategory === 'All'
    ? district.attractions
    : district.attractions.filter(a => a.category === filterCategory)

  const tabs = [
    { id: 'attractions', label: 'Top Attractions', icon: Mountain },
    { id: 'accommodation', label: 'Accommodation', icon: Bed },
    { id: 'tips', label: 'Travel Tips', icon: Lightbulb },
    { id: 'festivals', label: 'Festivals', icon: Calendar },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
  ]

  const handleTabClick = (id) => {
    setActiveTab(id)
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img
          src={district.coverImage}
          alt={district.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/20 to-slate-950" />
        <div className={`absolute inset-0 bg-gradient-to-br ${district.color} opacity-10`} />

        {/* Back Button */}
        <button
          onClick={() => navigate('/travel')}
          className="absolute top-8 left-4 md:left-8 flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full font-body text-sm hover:bg-white/20 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> All Districts
        </button>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-12 md:px-8 md:pb-16 max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-forest-500/80 backdrop-blur-sm text-white text-xs font-body font-medium px-3 py-1 rounded-full">
              📍 {district.capital}
            </span>
            <span className="bg-white/10 backdrop-blur-sm text-white/80 text-xs font-body px-3 py-1 rounded-full">
              🏔️ {district.altitude}
            </span>
            <span className="bg-white/10 backdrop-blur-sm text-white/80 text-xs font-body px-3 py-1 rounded-full">
              📅 Best: {district.bestTime}
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-white leading-tight mb-3">
            {district.name}
          </h1>
          <p className="font-accent text-xl md:text-2xl text-gold-400/80 italic mb-4">{district.tagline}</p>
          <p className="font-body text-white/60 max-w-3xl leading-relaxed">{district.description}</p>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-6 mt-6">
            <div className="flex items-center gap-2">
              <Mountain className="w-4 h-4 text-forest-400" />
              <span className="font-body text-white/60 text-sm">{district.area}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-forest-400" />
              <span className="font-body text-white/60 text-sm">{district.population}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-forest-400" />
              <span className="font-body text-white/60 text-sm">{district.attractions.length} Top Attractions</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="sticky top-16 z-40 bg-slate-950/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleTabClick(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-body text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeTab === id
                    ? 'bg-forest-500 text-white shadow-lg shadow-forest-500/30'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* ─── ATTRACTIONS ─── */}
        <section id="attractions" className="scroll-mt-36 mb-16">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-3xl md:text-4xl text-white">
                  Top <span className="gradient-text">Attractions</span>
                </h2>
                <p className="font-body text-white/50 mt-2">{district.attractions.length} must-visit places in {district.name}</p>
              </div>
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1.5 rounded-full font-body text-xs font-medium transition-all duration-200 ${
                      filterCategory === cat
                        ? 'bg-forest-500 text-white'
                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredAttractions.map((place, i) => (
                <PlaceCard key={place.name} place={place} index={i} />
              ))}
            </div>
        </section>

        {/* ─── ACCOMMODATION ─── */}
        <section id="accommodation" className="scroll-mt-36 mb-16">
            <div className="mb-10">
              <h2 className="font-display text-3xl md:text-4xl text-white mb-2">
                Where to <span className="gradient-text">Stay</span>
              </h2>
              <p className="font-body text-white/50">Curated accommodation options for every budget in {district.name}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {district.accommodation.map(({ name, type, price, description }) => (
                <div key={name} className="card-glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-forest-500/20 border border-forest-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Bed className="w-6 h-6 text-forest-400" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg text-white">{name}</h3>
                        <span className="font-body text-forest-400 text-xs font-medium">{type}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-body text-white font-semibold text-sm">{price}</div>
                    </div>
                  </div>
                  <p className="font-body text-white/60 text-sm leading-relaxed">{description}</p>
                  <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-forest-400 text-sm font-body font-medium hover:text-forest-300 transition-colors group-hover:gap-3">
                    Enquire about booking <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            {/* Booking Note */}
            <div className="mt-8 card-glass rounded-2xl p-6 border-forest-500/30 bg-forest-900/20">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-forest-500/30 flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5 text-forest-400" />
                </div>
                <div>
                  <h4 className="font-body font-semibold text-white mb-2">Booking Tips</h4>
                  <p className="font-body text-white/60 text-sm leading-relaxed">
                    Book at least 2–4 weeks in advance during peak season (Oct–Dec & Mar–May). Prices listed are approximate and may vary. Contact us for the best rates and exclusive deals with our partner properties.
                  </p>
                  <Link to="/contact" className="btn-primary mt-4 text-sm py-2">
                    Get Best Rates <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
        </section>

        {/* ─── TRAVEL TIPS ─── */}
        <section id="tips" className="scroll-mt-36 mb-16">
            <div className="mb-10">
              <h2 className="font-display text-3xl md:text-4xl text-white mb-2">
                Travel <span className="gradient-text">Tips</span>
              </h2>
              <p className="font-body text-white/50">Essential advice for visiting {district.name}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
              {district.travelTips.map((tip, i) => (
                <div key={i} className="card-glass rounded-2xl p-5 hover:bg-white/10 transition-all duration-300 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-forest-500/20 border border-forest-500/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="font-display text-forest-400 text-sm">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="font-body text-white/70 text-sm leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>

            {/* General Sikkim Tips */}
            <div className="card-glass rounded-2xl p-8 bg-gradient-to-br from-forest-900/30 to-transparent">
              <h3 className="font-display text-2xl text-white mb-6">General Sikkim Guidelines</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { emoji: '🌿', tip: 'Sikkim is an organic state – respect its clean environment. No single-use plastic.' },
                  { emoji: '🙏', tip: 'Remove footwear before entering monasteries and religious sites.' },
                  { emoji: '📸', tip: 'Always ask permission before photographing people or sacred ceremonies.' },
                  { emoji: '🚰', tip: 'Carry a reusable water bottle. Water is pure in mountain streams but purify it.' },
                  { emoji: '👗', tip: 'Dress modestly near temples and monasteries. Carry a scarf or shawl.' },
                  { emoji: '💰', tip: 'Carry sufficient cash. ATMs are scarce in remote areas.' },
                  { emoji: '🌡️', tip: 'Weather can change rapidly. Always carry warm clothing and a rain jacket.' },
                  { emoji: '🏔️', tip: 'Acclimatize properly before ascending to altitudes above 3,000m.' },
                ].map(({ emoji, tip }) => (
                  <div key={tip} className="flex items-start gap-3">
                    <span className="text-xl">{emoji}</span>
                    <p className="font-body text-white/60 text-sm leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
        </section>

        {/* ─── FESTIVALS ─── */}
        <section id="festivals" className="scroll-mt-36 mb-16">
            <div className="mb-10">
              <h2 className="font-display text-3xl md:text-4xl text-white mb-2">
                Festivals & <span className="gradient-text">Events</span>
              </h2>
              <p className="font-body text-white/50">Experience the vibrant cultural calendar of {district.name}</p>
            </div>

            <div className="space-y-6 mb-12">
              {district.festivals.map(({ name, month, description }) => (
                <div key={name} className="card-glass rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-600/20 border border-gold-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Calendar className="w-6 h-6 text-gold-400 shrink-0" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl md:text-2xl text-white mb-2">{name}</h3>
                      <p className="font-body text-gold-400 text-xs font-medium mb-2">{month}</p>
                      <p className="font-body text-white/60 text-sm leading-relaxed">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Major Sikkim Festivals */}
            <div className="card-glass rounded-2xl p-8">
              <h3 className="font-display text-2xl text-white mb-6">Sikkim's Major Annual Festivals</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { name: 'Losar', time: 'Feb–Mar', desc: 'Tibetan New Year' },
                  { name: 'Saga Dawa', time: 'May–Jun', desc: 'Buddha\'s birth & enlightenment' },
                  { name: 'Pang Lhabsol', time: 'Aug–Sep', desc: 'Kangchenjunga worship festival' },
                  { name: 'Dashain/Dussehra', time: 'Oct', desc: 'Victory of good over evil' },
                  { name: 'Tihar/Diwali', time: 'Oct–Nov', desc: 'Festival of lights' },
                  { name: 'Lossong/Namsoong', time: 'Nov–Dec', desc: 'Sikkimese New Year' },
                ].map(({ name, time, desc }) => (
                  <div key={name} className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-body font-semibold text-white text-sm">{name}</span>
                      <span className="font-body text-forest-400 text-xs">{time}</span>
                    </div>
                    <span className="font-body text-white/40 text-xs">{desc}</span>
                  </div>
                ))}
              </div>
            </div>
        </section>

        {/* ─── FAQ ─── */}
        <section id="faq" className="scroll-mt-36">
            <div className="mb-10 text-center">
              <h2 className="font-display text-3xl md:text-4xl text-white mb-2">
                Frequently Asked <span className="gradient-text">Questions</span>
              </h2>
              <p className="font-body text-white/50">Everything you need to know about visiting {district.name}</p>
            </div>

            <div className="max-w-4xl mx-auto space-y-3 mb-12">
              {district.faqs.map(({ q, a }) => (
                <AccordionItem key={q} question={q} answer={a} />
              ))}
            </div>

            {/* General FAQs */}
            <div className="card-glass rounded-2xl p-8 mb-8">
              <h3 className="font-display text-2xl text-white mb-6 text-center">General {district.name} FAQs</h3>
              <div className="max-w-4xl mx-auto space-y-3">
                {district.generalFaqs?.map(({ q, a }) => (
                  <AccordionItem key={q} question={q} answer={a} />
                ))}
              </div>
            </div>

            {/* Still Have Questions */}
            <div className="card-glass rounded-2xl p-8 text-center bg-forest-900/20 border-forest-500/30">
              <HelpCircle className="w-12 h-12 text-forest-400 mx-auto mb-4" />
              <h3 className="font-display text-2xl text-white mb-3">Still Have Questions?</h3>
              <p className="font-body text-white/60 mb-6">
                Our local experts are available to answer any queries about visiting {district.name}. Reach out anytime.
              </p>
              <Link to="/contact" className="btn-primary">
                Ask Our Experts <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
        </section>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/travel" className="flex items-center gap-2 text-white/50 hover:text-white font-body text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to All Districts
          </Link>
          <Link to="/contact" className="btn-primary text-sm">
            Plan a Trip to {district.name} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}


