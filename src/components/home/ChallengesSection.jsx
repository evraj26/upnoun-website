import { motion } from 'framer-motion'
import { DollarSign, Users, TrendingUp, Shield, Clock, Globe } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'
import { Link } from 'react-router-dom'

const challenges = [
  { icon: DollarSign, title: 'Elevated Operational Costs', desc: 'In-house teams demand expensive salaries, benefits, and training budgets that drain resources away from core growth initiatives.', stat: '70%', statLabel: 'avg. cost savings with UpNoun', color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=75&auto=format&fit=crop' },
  { icon: Users, title: 'Talent Discovery & Retention', desc: 'Finding and retaining skilled professionals is time-consuming and costly — especially in competitive markets with high turnover.', stat: '10,000+', statLabel: 'vetted professionals ready', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100', img: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=400&q=75&auto=format&fit=crop' },
  { icon: TrendingUp, title: 'Scaling On Demand', desc: 'Business surges create staffing chaos. Traditional teams can\'t flex fast enough, leaving you overstaffed or overwhelmed.', stat: 'Same-day', statLabel: 'team scaling capability', color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-100', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=75&auto=format&fit=crop' },
  { icon: Shield, title: 'Compliance & Data Security', desc: 'GDPR, HIPAA, ISO, and SOC standards require dedicated expertise. A single compliance gap can result in millions in fines.', stat: 'Zero', statLabel: 'compliance violations', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', img: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&q=75&auto=format&fit=crop' },
  { icon: Clock, title: 'Time Zone & Coverage Gaps', desc: 'Your customers operate 24/7 globally. A team confined to one timezone means missed support windows and frustrated customers.', stat: '24/7/365', statLabel: 'seamless global coverage', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', img: 'https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=400&q=75&auto=format&fit=crop' },
  { icon: Globe, title: 'Global Market Navigation', desc: 'Entering new markets requires local language, cultural fluency, and regional expertise to avoid costly misalignments.', stat: '40+', statLabel: 'countries covered', color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=75&auto=format&fit=crop' },
]

export default function ChallengesSection() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">

        {/* Header — 2 column with image */}
        <ScrollReveal className="mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-5">
                Business Challenges
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold leading-tight mb-5">
                <span className="text-gray-900">The Problems That</span>
                <br />
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Hold Businesses Back
                </span>
              </h2>
              <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-lg">
                Every growing business faces the same operational barriers. UpNoun exists to eliminate
                all of them — giving you the freedom to focus on what you do best.
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden h-64 lg:h-72 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80&auto=format&fit=crop"
                alt="Business challenges"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/70 via-indigo-900/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-heading font-bold text-xl drop-shadow-lg">500+ enterprises</p>
                <p className="text-white/80 text-sm">overcame these challenges with UpNoun</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Challenge cards with images */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 cursor-default group"
              >
                {/* Image */}
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className={`absolute top-3 left-3 w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center shadow-md`}>
                    <c.icon className={`w-4 h-4 ${c.color}`} />
                  </div>
                  <h3 className="absolute bottom-3 left-3 right-3 text-white font-heading font-bold text-sm leading-tight drop-shadow-lg">
                    {c.title}
                  </h3>
                </div>

                {/* Body */}
                <div className="p-5">
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{c.desc}</p>
                  <div className={`pt-4 border-t ${c.border}`}>
                    <p className={`font-heading font-bold text-2xl ${c.color} leading-none`}>{c.stat}</p>
                    <p className="text-gray-400 text-xs mt-1">{c.statLabel}</p>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.5}>
          <div className="relative mt-14 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80&auto=format&fit=crop"
              alt="Enterprise team"
              className="w-full h-48 object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 via-purple-900/80 to-pink-900/70" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <p className="text-white font-heading font-bold text-xl sm:text-2xl mb-2 drop-shadow-lg">
                Sound familiar? You're not alone.
              </p>
              <p className="text-white/80 mb-5 max-w-xl text-sm sm:text-base">
                Over 500 enterprises worldwide have overcome these exact challenges with UpNoun.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white text-indigo-700 font-semibold text-sm hover:bg-indigo-50 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                Book Free Discovery Call
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
