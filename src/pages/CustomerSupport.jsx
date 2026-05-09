import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Headphones, MessageSquare, Mail, Heart, BarChart3, Globe, Star, CheckCircle, ArrowRight, Zap, Users, Clock } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const channels = [
  { icon: Headphones, title: 'Voice Support', desc: 'Warm, professional phone support with intelligent call routing, IVR management, and first-call resolution focus. Our agents become an extension of your brand.', metrics: ['< 30s answer', '98% CSAT', 'FCR > 87%'] },
  { icon: MessageSquare, title: 'Live Chat', desc: 'Real-time chat agents with AI-assist that suggest answers instantly. Proactive engagement, cart recovery prompts, and seamless human handoffs from bots.', metrics: ['< 15s response', '24/7 coverage', 'Concurrent chats'] },
  { icon: Mail, title: 'Email Management', desc: 'Professional email support with 2-hour SLA guarantee. Smart tagging, thread management, and templated responses that still feel human and personal.', metrics: ['< 2hr SLA', 'Auto-categorize', 'Sentiment scoring'] },
  { icon: Globe, title: 'Social Media', desc: 'Brand monitoring and response across Twitter/X, Facebook, Instagram, LinkedIn. Turn public complaints into public wins with fast, empathetic resolution.', metrics: ['All platforms', '< 1hr response', 'Brand protection'] },
  { icon: MessageSquare, title: 'WhatsApp & Messaging', desc: 'Support on WhatsApp Business, Apple Messages, Facebook Messenger, and WeChat. Meet customers exactly where they already communicate daily.', metrics: ['WhatsApp API', 'Rich media', 'End-to-end encrypt'] },
  { icon: BarChart3, title: 'Unified CRM', desc: 'All channels feed into one unified customer view. Full interaction history, sentiment tracking, and AI-driven next best action recommendations for every agent.', metrics: ['Single view', 'Full history', 'AI insights'] },
]

const stats = [
  { value: '98.5%', label: 'Average CSAT', icon: Star },
  { value: '< 30s', label: 'Phone Answer Time', icon: Clock },
  { value: '87%', label: 'First Contact Resolution', icon: CheckCircle },
  { value: '30+', label: 'Languages Supported', icon: Globe },
]

const features = [
  'Dedicated agents trained exclusively on your brand voice and products',
  'Real-time quality monitoring with call recording and screen capture',
  'Live performance dashboards accessible to your team 24/7',
  'Monthly business reviews with actionable insights and ROI analysis',
  'Flexible staffing — scale up or down with 48 hours notice',
  'GDPR, HIPAA, PCI DSS compliant across all channels',
  'AI-powered sentiment analysis and escalation triggers',
  'Multilingual support across 30+ languages with native fluency',
]

const plans = [
  {
    name: 'Starter',
    desc: 'Perfect for growing businesses',
    agents: '5–20 agents',
    color: 'from-slate-500/20 to-slate-600/20',
    border: 'border-slate-500/30',
    features: ['Voice + Email support', 'Business hours coverage', 'Weekly reporting', 'Dedicated team lead', '2-week onboarding'],
  },
  {
    name: 'Professional',
    desc: 'For scaling operations',
    agents: '20–100 agents',
    color: 'from-indigo-500/20 to-purple-500/20',
    border: 'border-indigo-500/40',
    popular: true,
    features: ['All channels included', '24/7 coverage', 'Real-time dashboards', 'QA monitoring', 'AI assist tools', 'Monthly exec review'],
  },
  {
    name: 'Enterprise',
    desc: 'Full custom engagement',
    agents: '100+ agents',
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    features: ['Fully bespoke model', 'Dedicated account exec', 'Custom SLA design', 'On-site training option', 'Priority escalation', 'Board-level reporting'],
  },
]

export default function CustomerSupport() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Customer Support Outsourcing — UpNoun</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-purple-950/20 to-dark-900" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Customer Support</span>
            <h1 className="section-title mb-6">
              Support That Delights.<br />
              <span className="gradient-text">Every Single Time.</span>
            </h1>
            <p className="section-subtitle max-w-2xl mx-auto mb-8">
              Omnichannel customer support that builds loyalty, drives repeat revenue, and turns
              frustrated customers into lifelong brand advocates — across every channel, in every language.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex">
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/case-studies" className="btn-secondary inline-flex">
                View Case Studies
              </Link>
            </div>
          </ScrollReveal>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.1}>
                <div className="glass-card p-5 text-center">
                  <s.icon className="w-5 h-5 text-indigo-400 mx-auto mb-2" />
                  <p className="text-2xl font-heading font-bold gradient-text">{s.value}</p>
                  <p className="text-slate-400 text-xs mt-1">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">Omnichannel Coverage</span>
            <h2 className="section-title mb-5">Every Channel. One Seamless Experience.</h2>
            <p className="section-subtitle max-w-xl mx-auto">Your customers expect to reach you their way. UpNoun ensures every channel feels equally excellent.</p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {channels.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.07}>
                <GlassCard className="h-full" glow>
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4">
                    <c.icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">{c.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{c.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {c.metrics.map(m => (
                      <span key={m} className="text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-2.5 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> {m}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="section-padding bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <ScrollReveal>
              <span className="badge mb-4 inline-flex">What's Included</span>
              <h2 className="section-title mb-6">Everything You Need to <span className="gradient-text">Win Customer Loyalty</span></h2>
              <p className="section-subtitle mb-8">Every UpNoun customer support engagement includes tools, management, and infrastructure — not just headcount.</p>
              <div className="grid gap-3">
                {features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fadeRight">
              <div className="glass-card p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                      <Users className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-white font-heading font-bold">Live Performance Dashboard</p>
                      <p className="text-slate-400 text-xs">Real-time · Always-on</p>
                    </div>
                  </div>
                  {[
                    { label: 'CSAT Score', value: '98.5%', color: 'bg-green-500', w: 'w-[98%]' },
                    { label: 'FCR Rate', value: '87%', color: 'bg-indigo-500', w: 'w-[87%]' },
                    { label: 'SLA Adherence', value: '99.8%', color: 'bg-purple-500', w: 'w-[99%]' },
                    { label: 'Agent Utilization', value: '82%', color: 'bg-cyan-500', w: 'w-[82%]' },
                  ].map(({ label, value, color, w }) => (
                    <div key={label} className="mb-5">
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-slate-400">{label}</span>
                        <span className="text-white font-semibold">{value}</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full ${color} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: w }}
                          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-14">
            <h2 className="section-title mb-5">Choose Your <span className="gradient-text">Engagement Model</span></h2>
            <p className="section-subtitle max-w-xl mx-auto">All plans include dedicated management, real-time reporting, and quality assurance.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 0.1}>
                <div className={`glass-card p-7 h-full bg-gradient-to-br ${plan.color} border ${plan.border} relative flex flex-col ${plan.popular ? 'ring-1 ring-indigo-500/50' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full text-white text-xs font-bold">
                      Most Popular
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="text-white font-heading font-bold text-2xl">{plan.name}</h3>
                    <p className="text-slate-400 text-sm mt-1">{plan.desc}</p>
                    <p className="text-indigo-400 font-semibold text-sm mt-2">{plan.agents}</p>
                  </div>
                  <div className="space-y-3 flex-1">
                    {plan.features.map(f => (
                      <div key={f} className="flex items-center gap-2.5">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className={`mt-6 text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all ${plan.popular ? 'btn-primary justify-center' : 'btn-secondary justify-center'}`}>
                    Get Started
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="glass-card p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-purple-600/10" />
              <div className="relative z-10">
                <Zap className="w-10 h-10 text-indigo-400 mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3">
                  Ready to Elevate Your Customer Experience?
                </h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                  Join 500+ enterprises who trust UpNoun to handle their most important customer relationships.
                  Get a custom proposal within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact" className="btn-primary inline-flex">
                    Request Free Proposal <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/case-studies" className="btn-secondary inline-flex">
                    View Results
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
