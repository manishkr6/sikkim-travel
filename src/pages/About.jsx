import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mountain, Leaf, Globe, Award, Users, Heart } from 'lucide-react'

const team = [
  {
    name: 'Tenzin Wangchuk',
    role: 'Chief Experience Officer',
    bio: 'A third-generation Sikkimese guide with 20+ years leading Himalayan expeditions.',
    img: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    name: 'Pema Choden',
    role: 'Cultural Curator',
    bio: 'Tibetologist and former museum director, bringing deep knowledge of Sikkimese heritage.',
    img: 'https://randomuser.me/api/portraits/women/42.jpg',
  },
  {
    name: 'Rajan Gurung',
    role: 'Adventure Lead',
    bio: 'Certified mountaineer and trekking guide specializing in high-altitude expeditions in Sikkim.',
    img: 'https://randomuser.me/api/portraits/men/33.jpg',
  },
]

const values = [
  { icon: Leaf, title: 'Sustainable Tourism', desc: 'Every trip we design minimizes environmental impact and contributes to local conservation efforts.' },
  { icon: Users, title: 'Community First', desc: 'We partner with local villages, guide communities, and artisans to ensure tourism benefits flow directly to Sikkimese people.' },
  { icon: Globe, title: 'Cultural Respect', desc: 'We educate travelers about local customs, sacred sites, and appropriate behavior to preserve Sikkim\'s living heritage.' },
  { icon: Award, title: 'Excellence Always', desc: 'From itinerary planning to on-ground experience, we maintain the highest standards of quality and safety.' },
]

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://assets.cntraveller.in/photos/61f37fee2a4c3abc8e111dba/3:2/w_1620,h_1080,c_limit/Rabdentse%20Ruins%20lead.jpg"
          alt="About Sikkim"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 to-slate-950" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium mb-4">Our Story</span>
          <h1 className="section-heading">About <span className="gradient-text">Sikkim Unveiled</span></h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium">Our Mission</span>
            <h2 className="font-display text-3xl md:text-4xl text-white mt-3 mb-6 leading-tight">
              Sharing the Soul of the <span className="gradient-text">Himalayas</span>
            </h2>
            <p className="font-body text-white/60 leading-relaxed mb-4">
              Sikkim Unveiled was founded in 2010 by a group of passionate Sikkimese locals who believed that true travel goes beyond sightseeing. We set out to create journeys that connect people deeply with the landscapes, communities, and living traditions of this extraordinary Himalayan state.
            </p>
            <p className="font-body text-white/60 leading-relaxed mb-4">
              From the sacred shores of Gurudongmar Lake to the ancient corridors of Pemayangtse Monastery, from the rhododendron-carpeted valleys of Varsey to the bustling streets of MG Marg — we know Sikkim intimately, and we want you to know it too.
            </p>
            <p className="font-body text-white/60 leading-relaxed mb-8">
              Our philosophy is simple: responsible travel that creates unforgettable experiences while protecting the environment and uplifting local communities. Every booking directly supports Sikkimese guides, homestay families, and conservation projects.
            </p>
            <Link to="/contact" className="btn-primary">
              Start Your Journey <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img src="https://s7ap1.scene7.com/is/image/incredibleindia/spiritual-spots-in-pelling-popular?qlt=82&ts=1726655959297" alt="Monastery" className="rounded-2xl h-64 object-cover" />
            <img src="https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=1200/QwRY54Li1HMwD7oNfpVQV19tCGirQWFSJf0v830W8V" alt="Temple" className="rounded-2xl h-64 object-cover mt-8" />
            <img src="https://etripto.in/uploads/0000/96/2023/04/29/snow-covered-yumthang-valley.jpg" alt="Valley" className="rounded-2xl h-48 object-cover" />
            <img src="https://hillstarholidays.com/wp-content/uploads/2022/09/3rd-image.jpg" alt="Mountains" className="rounded-2xl h-48 object-cover mt-4" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-forest-900/10 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium">What We Stand For</span>
            <h2 className="section-heading mt-3">Our Core <span className="gradient-text">Values</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-glass p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-forest-500/20 border border-forest-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-forest-400" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">{title}</h3>
                <p className="font-body text-white/50 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-body text-forest-400 text-sm tracking-widest uppercase font-medium">The People Behind the Magic</span>
          <h2 className="section-heading mt-3">Meet Our <span className="gradient-text">Team</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {team.map(({ name, role, bio, img }) => (
            <div key={name} className="card-glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 group">
              <div className="h-64 overflow-hidden">
                <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg text-white">{name}</h3>
                <p className="font-body text-forest-400 text-sm mb-3">{role}</p>
                <p className="font-body text-white/50 text-sm leading-relaxed">{bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-gradient-to-br from-forest-900 to-slate-900 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '14+', label: 'Years of Experience' },
            { num: '5,000+', label: 'Travelers Served' },
            { num: '6', label: 'Districts Covered' },
            { num: '98%', label: 'Satisfaction Rate' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="font-display text-4xl md:text-5xl text-gold-400 mb-2">{num}</div>
              <div className="font-body text-white/50 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-4">
        <Heart className="w-12 h-12 text-forest-400 mx-auto mb-6" />
        <h2 className="font-display text-3xl md:text-4xl text-white mb-4">
          Ready to Explore With Us?
        </h2>
        <p className="font-body text-white/50 max-w-xl mx-auto mb-8">
          Join thousands of travelers who have discovered the magic of Sikkim with our expert team.
        </p>
        <Link to="/contact" className="btn-primary">
          Get in Touch <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  )
}
