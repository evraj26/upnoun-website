import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { MessageSquare, Zap, Bot, Globe, BarChart3, Shield, CheckCircle, ArrowRight, Clock, Star, Users, TrendingUp } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const features = [
  { icon: Bot, title: 'AI-Assisted Agents', desc: 'Real-time AI suggestions help agents respond faster and more accurately, reducing handle time by up to 40%.', metrics: ['40% faster replies', 'Smart suggestions', 'Auto-complete'] },
  { icon: Globe, title: 'Multi-Language Support', desc: 'Native-fluency agents across 30+ languages ensure customers always feel understood, regardless of location.', metrics: ['30+ languages', 'Native fluency', 'Real-time translate'] },
  { icon: Zap, title: 'Proactive Engagement', desc: 'Trigger chat invitations based on user behavior — page dwell time, cart abandonment, exit intent — to convert browsers into buyers.', metrics: ['Behavior triggers', 'Cart recovery', 'Exit intent'] },
  { icon: BarChart3, title: 'Live Analytics Dashboard', desc: 'Real-time visibility into chat volume, wait times, CSAT scores, and agent performance accessible 24/7 to your team.', metrics: ['Live metrics', 'CSAT tracking', 'Custom reports'] },
  { icon: Shield, title: 'Secure & Compliant', desc: 'End-to-end encrypted chat sessions, PCI DSS-compliant for payment discussions, and GDPR/HIPAA-ready workflows.', metrics: ['E2E encryption', 'PCI DSS', 'GDPR ready'] },
  { icon: Users, title: 'Concurrent Handling', desc: 'Each agent manages 4–6 simultaneous chats, dramatically improving cost-per-contact versus voice support.', metrics: ['4–6 concurrent', '60% cost saving', 'Seamless queue'] },
]

const stats = [
  { value: '< 15s', label: 'First Response Time', icon: Clock },
  { value: '92%', label: 'CSAT Score', icon: Star },
  { value: '85%', label: 'First-Chat Resolution', icon: CheckCircle },
  { value: '24/7', label: 'Always-On Coverage', icon: TrendingUp },
]

const capabilities = [
  'Co-browsing for guided troubleshooting sessions',
  'Seamless bot-to-human handoff without repeating context',
  'File sharing and screenshot sharing within chat',
  'CRM integration — full customer history in agent view',
  'Proactive chat triggers based on visitor behavior',
  'Custom chat widget branding to match your website',
  'Conversation transcripts emailed automatically to customers',
  'Multilingual chat routing to native-language agents',
]

export default function LiveChatSupport() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Live Chat Support — UpNoun Global Solutions</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-green-600/10 blur-3xl" />
        <div className="container-max relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="badge mb-6 inline-flex">Live Chat Support</span>
              <h1 className="section-title mb-6">
                Real-Time Chat That
                <br /><span className="gradient-text">Converts & Retains</span>
              </h1>
              <p className="section-subtitle mb-8 max-w-lg">
                AI-assisted live chat agents resolving 85% of queries in the first interaction — available 24/7 across every platform your customers use.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary inline-flex">
                  Get Free Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="btn-secondary inline-flex">
                  View All Services
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80&auto=format&fit=crop"
                  alt="Live chat support team"
                  className="w-full h-80 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-white font-heading font-bold text-lg">Always On, Always Human</p>
                  <p className="text-white/70 text-sm">24/7 live chat with &lt; 15s response time</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map(s => (
                <div key={s.label} className="glass-card p-6 text-center">
                  <s.icon className="w-6 h-6 text-green-400 mx-auto mb-3" />
                  <p className="text-3xl font-heading font-bold text-white mb-1">{s.value}</p>
                  <p className="text-slate-400 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-12">
            <h2 className="section-title mb-4">Everything You Need in <span className="gradient-text">One Chat Platform</span></h2>
            <p className="section-subtitle max-w-2xl mx-auto">From AI assistance to proactive engagement, every feature designed to delight customers and boost conversion.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.07}>
                <GlassCard className="h-full" glow>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 p-0.5 mb-4">
                    <div className="w-full h-full rounded-xl bg-dark-800/80 flex items-center justify-center">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-white font-heading font-bold text-base mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{f.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {f.metrics.map(m => (
                      <span key={m} className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full">{m}</span>
                    ))}
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <h2 className="section-title mb-6">Full-Featured Chat <span className="gradient-text">Capabilities</span></h2>
              <ul className="space-y-3">
                {capabilities.map(c => (
                  <li key={c} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80&auto=format&fit=crop"
                  alt="Chat support technology"
                  className="w-full h-72 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal>
            <div className="glass-card p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-emerald-600/10" />
              <div className="relative z-10">
                <h2 className="text-3xl font-heading font-bold text-white mb-4">Ready to Launch Live Chat?</h2>
                <p className="text-slate-400 mb-6 max-w-xl mx-auto">Go live in as little as 2 weeks. Our team handles setup, training, and integration — zero disruption to your existing operations.</p>
                <Link to="/contact" className="btn-primary inline-flex">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
