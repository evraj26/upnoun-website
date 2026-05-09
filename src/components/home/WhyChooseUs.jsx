import { motion } from 'framer-motion'
import { Clock, BrainCircuit, Shield, Globe, TrendingUp, HeartHandshake, CheckCircle } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'

const reasons = [
  { icon: Clock, title: '24/7/365 Operations', desc: 'Round-the-clock support with zero downtime. Our global delivery centers ensure your customers always have someone to speak to.', highlight: '< 30s response', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: BrainCircuit, title: 'AI-Powered Intelligence', desc: 'Proprietary AI models assist agents in real time — instant answers, sentiment analysis, and resolution suggestions.', highlight: '40% faster', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  { icon: Shield, title: 'Enterprise Security', desc: 'ISO 27001, SOC 2 Type II, GDPR compliant. End-to-end encryption, role-based access, and full audit trails.', highlight: 'Zero breaches', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
  { icon: Globe, title: 'Global Scale, Local Touch', desc: 'Delivery centers across 6 continents with multilingual agents supporting 30+ languages and regional expertise.', highlight: '30+ languages', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
  { icon: TrendingUp, title: 'Measurable ROI', desc: 'Every engagement comes with defined KPIs, real-time dashboards, and monthly executive reports with ROI analysis.', highlight: '60% cost down', color: 'text-pink-600', bg: 'bg-pink-50', border: 'border-pink-100' },
  { icon: HeartHandshake, title: 'Dedicated Account Teams', desc: 'A senior account manager, operations lead, and QA specialist dedicated exclusively to your business success.', highlight: 'Named team', color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-100' },
]

const comparisons = [
  { feature: 'Setup Time', upnoun: '2 weeks', traditional: '3-6 months' },
  { feature: 'AI Integration', upnoun: 'Native', traditional: 'None' },
  { feature: 'Real-time Analytics', upnoun: 'Live dashboard', traditional: 'Monthly' },
  { feature: 'Scalability', upnoun: 'Same-day', traditional: 'Weeks notice' },
  { feature: 'CSAT Average', upnoun: '98.5%', traditional: '74-80%' },
  { feature: 'Cost vs In-house', upnoun: '-60%', traditional: '+15-30%' },
]

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">

        {/* Team photo banner */}
        <ScrollReveal className="mb-14">
          <div className="relative rounded-3xl overflow-hidden h-60 sm:h-80 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=1400&q=80&auto=format&fit=crop"
              alt="UpNoun global team"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/85 via-purple-900/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-14">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider mb-4 w-fit">
                Why UpNoun
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold leading-tight text-white drop-shadow-lg max-w-xl">
                The Partner That{' '}
                <span className="bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                  Elevates You
                </span>
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-3 max-w-lg">
                Not just a vendor — a strategic partner aligned with your goals.
              </p>
            </div>
            {/* Floating stats */}
            <div className="absolute bottom-5 right-6 flex gap-3">
              <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 text-center shadow-lg">
                <p className="text-purple-700 font-bold text-lg font-heading leading-none">98.5%</p>
                <p className="text-gray-500 text-xs">CSAT Score</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 text-center shadow-lg">
                <p className="text-green-700 font-bold text-lg font-heading leading-none">20+</p>
                <p className="text-gray-500 text-xs">Years Exp.</p>
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 text-center shadow-lg hidden sm:block">
                <p className="text-blue-700 font-bold text-lg font-heading leading-none">15k+</p>
                <p className="text-gray-500 text-xs">Agents</p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 6-card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {reasons.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 0.08}>
              <motion.div
                className={`rounded-2xl bg-white border ${r.border} p-6 flex flex-col gap-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default group shadow-sm`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-2xl ${r.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <r.icon className={`w-6 h-6 ${r.color}`} />
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${r.bg} ${r.color} font-semibold border ${r.border}`}>
                    {r.highlight}
                  </span>
                </div>
                <div>
                  <h3 className="text-gray-900 font-heading font-bold text-base mb-2">{r.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Comparison panel */}
        <ScrollReveal>
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1400&q=80&auto=format&fit=crop"
              alt="Business comparison"
              className="w-full h-full object-cover absolute inset-0 opacity-10"
              loading="lazy"
            />
            <div className="relative bg-white/95 border border-gray-100 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-gray-900 font-heading font-bold text-xl">UpNoun vs. Traditional BPO</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {comparisons.map(({ feature, upnoun, traditional }) => (
                  <div key={feature} className="rounded-xl bg-slate-50 border border-gray-100 p-4">
                    <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold mb-3">{feature}</p>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-green-700 font-bold text-sm">{upnoun}</span>
                      </div>
                      <span className="text-gray-400 text-sm line-through">{traditional}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
