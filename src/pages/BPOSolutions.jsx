import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Users, PhoneIncoming, PhoneOutgoing, MessageSquare, BarChart3, ArrowRight, CheckCircle } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const solutions = [
  { icon: Users, title: 'Customer Service', desc: 'Omnichannel customer support that builds loyalty and drives NPS scores.', features: ['Voice, chat, email', 'Brand alignment', 'CSAT reporting', 'QA monitoring'] },
  { icon: PhoneIncoming, title: 'Inbound Call Center', desc: 'Intelligent inbound call management with smart routing and FCR focus.', features: ['IVR management', 'Smart routing', 'First-call resolution', 'After-call work'] },
  { icon: PhoneOutgoing, title: 'Outbound Campaigns', desc: 'Data-driven outbound for sales, retention, and market research.', features: ['Predictive dialing', 'TCPA compliant', 'Script optimization', 'Lead scoring'] },
  { icon: MessageSquare, title: 'Multichannel CX', desc: 'Seamless experience across voice, chat, email, social, and messaging.', features: ['Omnichannel CRM', 'Social media support', 'Messaging apps', 'Unified inbox'] },
  { icon: BarChart3, title: 'Back Office Operations', desc: 'Data processing, document management, and operational support.', features: ['Data entry', 'Claims processing', 'Order management', 'Compliance tasks'] },
]

const industries = ['Retail & eCommerce', 'Financial Services', 'Healthcare', 'Technology', 'Telecommunications', 'Travel & Hospitality', 'Education', 'Insurance']

export default function BPOSolutions() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>BPO Solutions — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">BPO Solutions</span>
            <h1 className="section-title mb-6">World-Class BPO<br /><span className="gradient-text">Built for Scale</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">Complete outsourcing solutions from frontline customer service to complex back-office operations — all at enterprise scale.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="space-y-6">
            {solutions.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.07} variant={i % 2 === 0 ? 'fadeLeft' : 'fadeRight'}>
                <GlassCard className="group" hover={false}>
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-glow-sm">
                      <s.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-heading font-bold text-xl mb-2">{s.title}</h3>
                      <p className="text-slate-400 mb-4 leading-relaxed">{s.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {s.features.map(f => (
                          <span key={f} className="flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                            <CheckCircle className="w-3 h-3 text-green-400" /> {f}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link to="/contact" className="btn-secondary py-2 px-4 text-sm flex-shrink-0">
                      Get Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-12">
            <GlassCard>
              <h3 className="text-white font-heading font-bold text-lg mb-4">Industries We Serve</h3>
              <div className="flex flex-wrap gap-3">
                {industries.map(ind => (
                  <span key={ind} className="px-4 py-2 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-500/20 text-sm">{ind}</span>
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
