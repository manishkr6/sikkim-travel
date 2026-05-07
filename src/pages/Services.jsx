import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mountain, Camera, Utensils, Car, Map, Shield, Star, Clock, Users } from 'lucide-react'

const services = [
  {
    icon: Mountain,
    title: 'Trekking & Expeditions',
    price: 'From ₹4,500/day',
    desc: 'Expert-guided treks from day hikes to multi-week high-altitude expeditions. Includes permits, certified guide, equipment support, and safety protocols.',
    features: ['Certified local guides', 'Permit arrangements', 'Safety equipment', 'Emergency protocols'],
    image: 'https://www.bikatadventures.com//images/Blogspot/LargeImage-places-to-visit-in-yuksom-Bikat-Adventures.jpg',
    popular: true,
  },
  {
    icon: Camera,
    title: 'Photography Tours',
    price: 'From ₹6,000/day',
    desc: 'Specialized tours designed for photographers, timed for golden hour and featuring locations not found in standard itineraries. Led by local photographers.',
    features: ['Golden hour access', 'Off-the-beaten-path spots', 'Expert guidance', 'Post-processing tips'],
    image: 'https://thumbs.dreamstime.com/b/landscape-pangolakha-wildlife-sanctuary-sikkim-shot-iphone-313503434.jpg',
  },
  {
    icon: Map,
    title: 'Cultural Immersion',
    price: 'From ₹3,500/day',
    desc: 'Deep cultural experiences including monastery visits, traditional cooking classes, festival participation, and authentic homestay with Sikkimese families.',
    features: ['Monastery visits', 'Cooking classes', 'Festival access', 'Homestay experiences'],
    image: 'https://imgcdn.flamingotravels.co.in/Images/PlacesOfInterest/Namgyal%20Institute%20Of%20Tibetology.jpg',
  },
  {
    icon: Car,
    title: 'Luxury Road Trips',
    price: 'From ₹8,000/day',
    desc: 'Curated road journeys through all six districts in premium vehicles with professional drivers, luxury accommodation, and fine dining at hidden gems.',
    features: ['Premium vehicles', 'Luxury stays', 'Fine dining', 'Personal concierge'],
    image: 'https://www.dangerousroads.org/images/thumbs/900x/9/apavedroadto0-cb770307.jpg',
  },
  {
    icon: Utensils,
    title: 'Culinary Journeys',
    price: 'From ₹2,800/day',
    desc: 'Explore Sikkim through its food – from Tibetan thukpa to Nepali sel roti, organic cardamom tea estates, and farm-to-table experiences in rural villages.',
    features: ['Farm visits', 'Cooking workshops', 'Tea estate tours', 'Local market walks'],
    image: 'https://drivetonortheast.com/uploads/blog/images/blog-4025-6597.jpg',
  },
  {
    icon: Shield,
    title: 'Family Packages',
    price: 'From ₹2,500/person/day',
    desc: 'Child-friendly itineraries designed for families, with age-appropriate activities, safe transportation, and accommodation suited to all ages.',
    features: ['Child-friendly activities', 'Safe transport', 'Family accommodation', 'Flexible pace'],
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/6d/8f/92/img-20201203-165738-largejpg.jpg?w=1200&h=-1&s=1',
  },
]

const packages = [
  {
    name: 'Sikkim Essentials',
    duration: '5 Days / 4 Nights',
    price: '₹28,000',
    perPerson: 'per person (twin sharing)',
    highlights: ['Gangtok City Tour', 'Tsomgo Lake & Nathula', 'Rumtek Monastery', 'Pelling Day Trip', 'Namchi Char Dham'],
    recommended: false,
  },
  {
    name: 'Himalayan Explorer',
    duration: '10 Days / 9 Nights',
    price: '₹52,000',
    perPerson: 'per person (twin sharing)',
    highlights: ['All 6 Districts', 'North Sikkim & Gurudongmar', 'Yumthang Valley', 'West Sikkim Heritage', 'Buddha Park Ravangla', 'Barsey Trek'],
    recommended: true,
  },
  {
    name: 'North Sikkim Odyssey',
    duration: '7 Days / 6 Nights',
    price: '₹38,000',
    perPerson: 'per person (twin sharing)',
    highlights: ['Gurudongmar Lake', 'Yumthang & Zero Point', 'Lachen & Lachung', 'Chopta Valley', 'Thangu Meadows'],
    recommended: false,
  },
]

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src="https://www.esikkimtourism.in/wp-content/uploads/2019/04/geyzing-faetured.jpg" alt="Services" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium mb-4">What We Offer</span>
          <h1 className="section-heading">Our <span className="gradient-text">Services</span></h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading">Crafted <span className="gradient-text">Experiences</span></h2>
          <p className="font-body text-white/50 mt-4 max-w-2xl mx-auto">
            Every service is thoughtfully designed to give you the authentic Sikkim experience, handled end-to-end by our local experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, price, desc, features, image, popular }) => (
            <div key={title} className={`card-glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 hover:-translate-y-1 group relative ${popular ? 'border-forest-500/50' : ''}`}>
              {popular && (
                <div className="absolute top-4 right-4 z-10 bg-forest-500 text-white text-xs font-body font-medium px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> Most Popular
                </div>
              )}
              <div className="h-48 overflow-hidden">
                <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 h-48 bg-gradient-to-b from-transparent to-slate-950/80" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-forest-500/20 border border-forest-500/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-forest-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-white">{title}</h3>
                    <span className="font-body text-forest-400 text-sm font-medium">{price}</span>
                  </div>
                </div>
                <p className="font-body text-white/50 text-sm leading-relaxed mb-4">{desc}</p>
                <ul className="space-y-2">
                  {features.map(f => (
                    <li key={f} className="flex items-center gap-2 font-body text-white/60 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-forest-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-5 btn-outline w-full justify-center text-sm py-2">
                  Book This Service
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tour Packages */}
      <section className="py-24 bg-forest-900/10 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium">Ready-to-Book</span>
            <h2 className="section-heading mt-3">Tour <span className="gradient-text">Packages</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map(({ name, duration, price, perPerson, highlights, recommended }) => (
              <div key={name} className={`card-glass rounded-2xl p-8 relative ${recommended ? 'border-forest-500/60 bg-forest-900/20' : ''}`}>
                {recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-forest-500 to-forest-600 text-white text-xs font-body font-semibold px-4 py-1 rounded-full">
                    BEST VALUE
                  </div>
                )}
                <h3 className="font-display text-xl text-white mb-2">{name}</h3>
                <div className="flex items-center gap-2 text-white/50 text-sm font-body mb-4">
                  <Clock className="w-4 h-4" /> {duration}
                </div>
                <div className="font-display text-3xl text-white mb-1">{price}</div>
                <div className="font-body text-white/40 text-xs mb-6">{perPerson}</div>
                <ul className="space-y-2 mb-6">
                  {highlights.map(h => (
                    <li key={h} className="flex items-start gap-2 font-body text-white/60 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-forest-400 mt-1.5 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={recommended ? 'btn-primary w-full justify-center' : 'btn-outline w-full justify-center'}>
                  Book Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading">How It <span className="gradient-text">Works</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Choose Your Trip', desc: 'Browse our packages or describe your dream journey to our team.' },
            { step: '02', title: 'Customize', desc: 'We tailor every detail to your preferences, fitness, and timeline.' },
            { step: '03', title: 'We Prepare', desc: 'Permits, accommodation, guides – we handle every logistic for you.' },
            { step: '04', title: 'Experience Sikkim', desc: 'Arrive and immerse yourself. We\'re with you every step of the way.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="text-center">
              <div className="w-16 h-16 rounded-full border-2 border-forest-500/50 flex items-center justify-center mx-auto mb-4">
                <span className="font-display text-2xl gradient-text">{step}</span>
              </div>
              <h3 className="font-display text-lg text-white mb-2">{title}</h3>
              <p className="font-body text-white/50 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
