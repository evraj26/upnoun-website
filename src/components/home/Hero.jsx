import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Play, Star, TrendingUp, Users, Clock, Award, Shield } from 'lucide-react'

const stats = [
  { value: '500+',   label: 'Global Clients',  icon: Users,      color: 'text-indigo-400'  },
  { value: '99.99%', label: 'Uptime SLA',       icon: TrendingUp, color: 'text-emerald-400' },
  { value: '< 30s',  label: 'Response Time',    icon: Clock,      color: 'text-cyan-400'    },
  { value: '20+',    label: 'Years Expert',      icon: Award,      color: 'text-violet-400'  },
]

const trust = ['ISO 27001', 'SOC 2 Type II', 'GDPR Compliant', 'HIPAA Ready']

const cards = [
  {
    pos: 'top-[8%] right-[2%]',
    delay: 0,
    content: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
          <TrendingUp className="w-4.5 h-4.5 text-emerald-400" />
        </div>
        <div>
          <p className="text-white font-bold text-lg font-heading leading-none">63%</p>
          <p className="text-slate-400 text-[11px] mt-0.5">Cost Reduction</p>
        </div>
      </div>
    ),
  },
  {
    pos: 'top-[44%] right-[0%]',
    delay: 0.5,
    content: (
      <div className="text-center px-1">
        <div className="flex justify-center gap-0.5 mb-1.5">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />)}
        </div>
        <p className="text-white font-bold text-base font-heading">4.9 / 5</p>
        <p className="text-slate-400 text-[11px] mt-0.5">G2 Rating</p>
      </div>
    ),
  },
  {
    pos: 'bottom-[22%] right-[2%]',
    delay: 1,
    content: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
          <Users className="w-4.5 h-4.5 text-indigo-400" />
        </div>
        <div>
          <p className="text-white font-bold text-lg font-heading leading-none">15,000+</p>
          <p className="text-slate-400 text-[11px] mt-0.5">Agents Online</p>
        </div>
      </div>
    ),
  },
]

const fade = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const up   = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: '#0F172A' }}>

      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: 'linear-gradient(#818cf8 1px,transparent 1px),linear-gradient(90deg,#818cf8 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        {/* Glows */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 65%)' }} />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.45) 0%, transparent 65%)' }} />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.3) 0%, transparent 65%)' }} />
        {/* Animated orbs */}
        <motion.div
          className="absolute top-20 right-[20%] w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.15) 0%, transparent 70%)' }}
          animate={{ y: [-20, 20, -20], scale: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-32 left-[15%] w-48 h-48 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.1) 0%, transparent 70%)' }}
          animate={{ y: [15, -15, 15], scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-8rem)]">

          {/* ── LEFT ── */}
          <motion.div variants={fade} initial="hidden" animate="show" className="flex flex-col justify-center">

            {/* Live badge */}
            <motion.div variants={up} className="mb-7">
              <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(129,140,248,0.3)', color: '#a5b4fc' }}>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                Trusted by 500+ Global Enterprises
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={up}
              className="font-heading font-extrabold leading-[1.05] tracking-tight mb-6 text-[2.6rem] sm:text-5xl md:text-6xl lg:text-5xl xl:text-[3.4rem]">
              <span className="text-white">World-Class </span>
              <span style={{
                background: 'linear-gradient(135deg,#818cf8 0%,#a78bfa 40%,#22d3ee 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>BPO &amp; Tech</span>
              <br />
              <span className="text-white">Support That </span>
              <span style={{
                background: 'linear-gradient(135deg,#34d399 0%,#22d3ee 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>Saves 70%</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={up} className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-[520px] mb-8"
              style={{ lineHeight: '1.7' }}>
              Scale your operations with UpNoun's enterprise-grade outsourcing.
              24/7 multilingual support across 40+ countries — at a fraction of in-house cost.
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={up} className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm sm:text-base cursor-pointer group transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)', color: '#fff', boxShadow: '0 4px 24px rgba(34,197,94,0.35)' }}>
                Book Free Discovery Call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl font-semibold text-sm sm:text-base cursor-pointer transition-all duration-200 hover:bg-white/10"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#cbd5e1' }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(129,140,248,0.2)' }}>
                  <Play className="w-3 h-3 text-indigo-400 fill-indigo-400 ml-0.5" />
                </div>
                Explore Services
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={up} className="flex flex-wrap gap-4 mb-9">
              {trust.map(b => (
                <div key={b} className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span className="text-xs text-slate-400 font-medium">{b}</span>
                </div>
              ))}
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left', height: '1px', background: 'linear-gradient(90deg,rgba(129,140,248,0.5),rgba(255,255,255,0.05),transparent)' }}
              className="mb-7"
            />

            {/* Stats */}
            <motion.div variants={up} className="grid grid-cols-4 gap-4">
              {stats.map(s => (
                <div key={s.label} className="text-center">
                  <s.icon className={`w-4 h-4 ${s.color} mx-auto mb-1.5`} />
                  <p className={`text-xl font-heading font-extrabold leading-none ${s.color}`}>{s.value}</p>
                  <p className="text-[10px] text-slate-500 mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </motion.div>

          </motion.div>

          {/* ── RIGHT ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex items-center justify-end"
          >
            {/* Glow behind image */}
            <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
              style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }} />

            {/* Image card */}
            <div className="relative w-full max-w-lg xl:max-w-[540px]">
              <div className="relative rounded-3xl overflow-hidden"
                style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)' }}>
                <img
                  src="https://images.unsplash.com/photo-1553484771-047a44eee27a?w=900&q=85&auto=format&fit=crop"
                  alt="UpNoun support team"
                  className="w-full h-[490px] xl:h-[530px] object-cover object-center"
                  loading="eager"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(15,23,42,0.85) 0%,rgba(15,23,42,0.2) 50%,transparent 100%)' }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to right,rgba(15,23,42,0.3),transparent)' }} />

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-heading font-bold text-lg leading-none">UpNoun Global Team</p>
                      <p className="text-slate-300 text-xs mt-1">15,000+ agents across 6 continents</p>
                    </div>
                    <div className="flex -space-x-2">
                      {[
                        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=60&q=80&auto=format&fit=crop',
                        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=60&q=80&auto=format&fit=crop',
                        'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&q=80&auto=format&fit=crop',
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80&auto=format&fit=crop',
                      ].map((src, i) => (
                        <img key={i} src={src} alt="Team member"
                          className="w-8 h-8 rounded-full object-cover object-top"
                          style={{ border: '2px solid rgba(255,255,255,0.25)', zIndex: 4 - i }}
                        />
                      ))}
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[9px] font-bold"
                        style={{ background: '#6366f1', border: '2px solid rgba(255,255,255,0.25)', zIndex: 0 }}>+99</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner accent */}
              <div className="absolute -top-3 -right-3 w-20 h-20 rounded-2xl opacity-60"
                style={{ background: 'linear-gradient(135deg,rgba(129,140,248,0.3),rgba(34,211,238,0.15))', border: '1px solid rgba(129,140,248,0.2)' }} />
              <div className="absolute -bottom-3 -left-3 w-14 h-14 rounded-xl opacity-50"
                style={{ background: 'linear-gradient(135deg,rgba(167,139,250,0.25),transparent)', border: '1px solid rgba(167,139,250,0.2)' }} />
            </div>

            {/* Floating cards */}
            {cards.map((card, i) => (
              <motion.div
                key={i}
                className={`absolute ${card.pos} z-20`}
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
              >
                <div className="rounded-2xl px-4 py-3.5 backdrop-blur-xl"
                  style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
                  {card.content}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to top,#0F172A,transparent)' }} />
    </section>
  )
}
