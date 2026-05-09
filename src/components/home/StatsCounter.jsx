import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import ScrollReveal from '../common/ScrollReveal'
import { TrendingUp, Users, Globe, Clock, Star } from 'lucide-react'
import { motion } from 'framer-motion'

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'Enterprise Clients', desc: 'Fortune 500 & global brands', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: Globe, value: 40, suffix: '+', label: 'Countries Served', desc: 'Worldwide operations', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  { icon: Star, value: 98.5, suffix: '%', decimals: 1, label: 'CSAT Score', desc: 'Customer satisfaction', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100' },
  { icon: Clock, value: 99.99, suffix: '%', decimals: 2, label: 'Uptime SLA', desc: 'Guaranteed availability', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
  { icon: Users, value: 15000, suffix: '+', label: 'Agents Deployed', desc: 'Across all programs', color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-100' },
  { icon: TrendingUp, value: 60, suffix: '%', label: 'Cost Reduction', desc: 'Average client savings', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
]

function StatCard({ icon: Icon, value, suffix, label, desc, decimals = 0, color, bg, border }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })
  return (
    <motion.div
      ref={ref}
      className={`rounded-2xl bg-white border ${border} p-6 text-center group hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-default shadow-sm`}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div className={`text-4xl font-heading font-extrabold mb-1 ${color}`}>
        {inView ? <CountUp start={0} end={value} duration={2.5} decimals={decimals} separator="," suffix={suffix} /> : '0'}
      </div>
      <p className="text-gray-800 font-semibold font-heading text-sm mb-1">{label}</p>
      <p className="text-gray-400 text-xs">{desc}</p>
    </motion.div>
  )
}

export default function StatsCounter() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">

        {/* Image banner */}
        <ScrollReveal className="mb-14">
          <div className="relative rounded-3xl overflow-hidden h-52 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1400&q=80&auto=format&fit=crop"
              alt="Enterprise performance"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 via-pink-900/60 to-purple-900/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider mb-3">
                By the Numbers
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white drop-shadow-lg">
                Performance That{' '}
                <span className="bg-gradient-to-r from-orange-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  Speaks for Itself
                </span>
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-2 max-w-xl">
                Real metrics from real clients — measurable results across every engagement.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.08}>
              <StatCard {...stat} />
            </ScrollReveal>
          ))}
        </div>

        {/* Quote banner */}
        <ScrollReveal className="mt-12" delay={0.4}>
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1400&q=80&auto=format&fit=crop"
              alt="Client office"
              className="w-full h-40 object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/80 to-purple-900/80" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-lg md:text-xl font-heading font-bold text-white max-w-3xl">
                "UpNoun reduced our support costs by{' '}
                <span className="text-orange-300">63%</span> while improving CSAT from 82% to{' '}
                <span className="text-green-300">97.4%</span>"
              </p>
              <p className="text-white/60 text-sm mt-2">— Chief Operating Officer, GlobalTech Inc.</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
