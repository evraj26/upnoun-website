import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Mail, Clock, Tag, BarChart3, Shield, Zap, CheckCircle, ArrowRight, Star, TrendingUp, Users, Inbox } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const features = [
  { icon: Clock, title: '2-Hour SLA Guarantee', desc: 'Industry-leading 2-hour first-response SLA with 98% on-time delivery. Escalation protocols ensure no ticket ever falls through the cracks.', metrics: ['< 2hr response', '98% on-time', 'Auto-escalation'] },
  { icon: Tag, title: 'Smart Tagging & Routing', desc: 'AI-powered email classification automatically tags, prioritizes, and routes tickets to the right specialist team — eliminating manual triage entirely.', metrics: ['Auto-tagging', 'Smart routing', 'Priority scoring'] },
  { icon: Zap, title: 'Template Library', desc: '500+ pre-approved response templates refined for tone, accuracy, and brand voice — keeping every reply consistent yet personal.', metrics: ['500+ templates', 'Brand voice', 'Personalization'] },
  { icon: BarChart3, title: 'Ticket Analytics', desc: 'Full visibility into volume trends, agent performance, resolution times, and topic clusters — with weekly and monthly executive reports.', metrics: ['Volume trends', 'Agent KPIs', 'Topic analysis'] },
  { icon: Shield, title: 'Compliance Ready', desc: 'GDPR-compliant data handling, HIPAA-ready workflows for healthcare clients, and PCI DSS-aware practices for financial email support.', metrics: ['GDPR', 'HIPAA ready', 'PCI DSS'] },
  { icon: Inbox, title: 'Unified Inbox', desc: 'All email queues — sales, support, billing, escalations — managed in one unified view with full CRM history accessible to every agent.', metrics: ['All queues', 'CRM integrated', 'Full history'] },
]

const stats = [
  { value: '< 2hr', label: 'Response SLA', icon: Clock },
  { value: '98%', label: 'First-Reply Resolution', icon: CheckCircle },
  { value: '96%', label: 'CSAT Score', icon: Star },
  { value: '24/7', label: 'Email Coverage', icon: TrendingUp },
]

const capabilities = [
  'Dedicated email queues per department or product line',
  'Auto-responder sequences for common inquiry types',
  'Sentiment analysis flags frustrated customers for priority handling',
  'Attachment handling and secure document processing',
  'Multi-timezone coverage — no off-hours backlog',
  'Integration with Zendesk, Freshdesk, Salesforce, HubSpot',
  'Weekly digest reports delivered to stakeholders automatically',
  'Escalation matrix with defined SLA at each tier',
]

export default function EmailSupport() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Email Support — UpNoun Global Solutions</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="container-max relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="badge mb-6 inline-flex">Email Support</span>
              <h1 className="section-title mb-6">
                Zero-Backlog Email
                <br /><span className="gradient-text">2-Hour SLA Guaranteed</span>
              </h1>
              <p className="section-subtitle mb-8 max-w-lg">
                Professional email support with AI-powered triage, 500+ brand-aligned templates, and 98% first-reply resolution — at a fraction of in-house cost.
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
                  src="https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&q=80&auto=format&fit=crop"
                  alt="Email support team"
                  className="w-full h-80 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-white font-heading font-bold text-lg">Inbox Zero, Every Day</p>
                  <p className="text-white/70 text-sm">98% first-reply resolution — guaranteed</p>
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
                  <s.icon className="w-6 h-6 text-blue-400 mx-auto mb-3" />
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
            <h2 className="section-title mb-4">Enterprise Email Management <span className="gradient-text">Built for Scale</span></h2>
            <p className="section-subtitle max-w-2xl mx-auto">Every feature engineered to eliminate email backlog, maintain brand consistency, and keep customers satisfied.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.07}>
                <GlassCard className="h-full" glow>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 p-0.5 mb-4">
                    <div className="w-full h-full rounded-xl bg-dark-800/80 flex items-center justify-center">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-white font-heading font-bold text-base mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{f.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {f.metrics.map(m => (
                      <span key={m} className="text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">{m}</span>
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
            <ScrollReveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=800&q=80&auto=format&fit=crop"
                  alt="Email management"
                  className="w-full h-72 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <h2 className="section-title mb-6">What's <span className="gradient-text">Included</span></h2>
              <ul className="space-y-3">
                {capabilities.map(c => (
                  <li key={c} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal>
            <div className="glass-card p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-600/10" />
              <div className="relative z-10">
                <h2 className="text-3xl font-heading font-bold text-white mb-4">Clear Your Email Backlog Forever</h2>
                <p className="text-slate-400 mb-6 max-w-xl mx-auto">Our team integrates with your existing helpdesk in days — not weeks. Start with a free audit of your current email operations.</p>
                <Link to="/contact" className="btn-primary inline-flex">
                  Book Free Audit <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
