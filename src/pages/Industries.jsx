import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ShoppingCart, Landmark, Heart, Code2, Plane, GraduationCap, Shield, Truck, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const industries = [
  { icon: ShoppingCart, title: 'Retail & eCommerce', color: 'from-orange-500 to-red-500', clients: '80+', desc: 'Order management, returns processing, loyalty support, and omnichannel CX for top retailers worldwide.', services: ['Order tracking support', 'Returns & refunds', 'Live chat conversions', 'Fraud prevention'] },
  { icon: Landmark, title: 'Financial Services', color: 'from-indigo-500 to-blue-500', clients: '120+', desc: 'Compliant, secure customer support for banks, insurance, fintech, and investment firms.', services: ['Account services', 'Claims processing', 'KYC support', 'Fraud alerts'] },
  { icon: Heart, title: 'Healthcare', color: 'from-rose-500 to-pink-500', clients: '60+', desc: 'HIPAA-compliant support for hospitals, clinics, telehealth, and health insurance providers.', services: ['Patient support', 'Appointment scheduling', 'Insurance queries', 'Medical billing'] },
  { icon: Code2, title: 'Technology', color: 'from-violet-500 to-purple-500', clients: '150+', desc: 'Tier 1-3 technical support, developer relations, and enterprise IT helpdesk for SaaS and tech companies.', services: ['L1/L2/L3 support', 'API support', 'Onboarding help', 'Bug reporting'] },
  { icon: Plane, title: 'Travel & Hospitality', color: 'from-cyan-500 to-teal-500', clients: '40+', desc: 'Reservations, disruption management, loyalty program support, and multilingual concierge services.', services: ['Booking support', 'Disruption handling', 'Loyalty programs', '30+ languages'] },
  { icon: GraduationCap, title: 'Education', color: 'from-amber-500 to-orange-500', clients: '35+', desc: 'Student support, admissions assistance, LMS helpdesk, and ed-tech platform support at scale.', services: ['Student helpdesk', 'Admissions support', 'LMS issues', 'Teacher support'] },
  { icon: Shield, title: 'Insurance', color: 'from-green-500 to-emerald-500', clients: '55+', desc: 'Claims processing, policy servicing, and compliant customer support for insurance carriers.', services: ['Claims intake', 'Policy queries', 'Compliance support', 'Agent support'] },
  { icon: Truck, title: 'Logistics', color: 'from-blue-500 to-indigo-500', clients: '45+', desc: 'Shipment tracking, delivery exception management, and B2B client support for logistics operators.', services: ['Shipment tracking', 'Exception handling', 'Driver support', 'B2B portal'] },
]

export default function Industries() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Industries — UpNoun Global Solutions</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Industries We Serve</span>
            <h1 className="section-title mb-6">Deep Expertise<br /><span className="gradient-text">Across Every Sector</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">UpNoun serves 8 major industry verticals with specialized teams, tools, and compliance expertise built for each sector.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.map((ind, i) => (
              <ScrollReveal key={ind.title} delay={i * 0.06}>
                <GlassCard className="h-full group" glow>
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${ind.color} p-0.5 flex-shrink-0`}>
                      <div className="w-full h-full rounded-xl bg-dark-800/80 flex items-center justify-center">
                        <ind.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-white font-heading font-bold text-lg">{ind.title}</h3>
                        <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">{ind.clients} clients</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{ind.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {ind.services.map(s => (
                      <span key={s} className="text-xs text-slate-500 bg-white/5 border border-white/8 px-2.5 py-1 rounded-full">{s}</span>
                    ))}
                  </div>
                  <Link to="/case-studies" className="flex items-center gap-1.5 text-xs text-indigo-400 font-medium mt-4 group-hover:gap-2.5 transition-all">
                    See case studies <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
