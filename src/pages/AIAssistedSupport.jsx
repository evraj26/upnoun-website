import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Bot, Brain, Zap, BarChart3, Shield, Globe, CheckCircle, ArrowRight, MessageSquare, TrendingUp, Clock } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const capabilities = [
  {
    icon: Brain,
    title: 'Real-Time Agent Assist',
    desc: 'Our AI listens to every conversation and surfaces the exact right knowledge base article, response suggestion, or escalation path — in real time, before the agent even has to search.',
    highlight: '40% faster resolution',
  },
  {
    icon: Bot,
    title: 'Intelligent Chatbots',
    desc: 'Conversational AI bots that handle Tier 1 queries end-to-end — FAQs, order lookups, account changes, appointment booking. Seamless human handoff when complexity exceeds bot capability.',
    highlight: '70% automation rate',
  },
  {
    icon: MessageSquare,
    title: 'Sentiment Analysis',
    desc: 'Live sentiment scoring on every interaction. When frustration spikes, the system automatically alerts supervisors, adjusts tone suggestions, and prioritizes escalation queue.',
    highlight: 'Real-time scoring',
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    desc: 'AI models trained on your historical data predict contact volume, identify churn risk customers, and surface product/service issues before they become crises.',
    highlight: '89% accuracy',
  },
  {
    icon: TrendingUp,
    title: 'Auto-QA & Coaching',
    desc: '100% of interactions automatically scored against your quality framework. AI-generated coaching recommendations delivered to agents after every shift — no manual QA required.',
    highlight: '100% coverage',
  },
  {
    icon: Shield,
    title: 'Fraud & Anomaly Detection',
    desc: 'Pattern recognition identifies unusual account activity, social engineering attempts, and compliance violations in real time — protecting both your customers and your business.',
    highlight: '< 0.1% miss rate',
  },
]

const workflow = [
  { step: '01', title: 'Contact Received', desc: 'Customer contacts via any channel. AI immediately classifies intent, sentiment, and urgency.' },
  { step: '02', title: 'Smart Routing', desc: 'AI routes to the optimal agent based on skill, history, language, and current load — not just availability.' },
  { step: '03', title: 'Agent Assist Activates', desc: 'AI surfaces relevant knowledge, suggests responses, and flags compliance risks during the live conversation.' },
  { step: '04', title: 'Resolution & Auto-Summary', desc: 'AI auto-generates a call summary, CRM update, and follow-up tasks. Agent spends 0 time on after-call work.' },
  { step: '05', title: 'Post-Interaction Learning', desc: 'Every resolved interaction feeds back into the AI model, making suggestions smarter with every interaction.' },
  { step: '06', title: 'QA & Insights', desc: 'Interaction auto-scored, coaching insights generated, and analytics surfaced to management dashboards.' },
]

const integrations = ['Zendesk', 'Salesforce', 'HubSpot', 'ServiceNow', 'Freshdesk', 'Intercom', 'Genesys', 'Avaya', 'Twilio', 'AWS Connect', 'Microsoft Teams', 'Slack']

const stats = [
  { value: '40%', label: 'Faster Resolution', icon: Clock },
  { value: '70%', label: 'Automation Rate', icon: Bot },
  { value: '100%', label: 'QA Coverage', icon: CheckCircle },
  { value: '60%', label: 'AHT Reduction', icon: TrendingUp },
]

export default function AIAssistedSupport() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>AI Assisted Support — UpNoun</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-violet-950/20 to-dark-900" />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full bg-violet-600/15 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              AI Assisted Support
            </span>
            <h1 className="section-title mb-6">
              Human Intelligence.<br />
              <span className="gradient-text">Supercharged by AI.</span>
            </h1>
            <p className="section-subtitle max-w-2xl mx-auto mb-8">
              UpNoun's proprietary AI layer sits inside every agent's workflow — surfacing answers, detecting sentiment,
              automating post-call work, and continuously learning from every interaction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex">
                See a Live Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/case-studies" className="btn-secondary inline-flex">
                View AI Results
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.1}>
                <div className="glass-card p-5 text-center border border-violet-500/20">
                  <s.icon className="w-5 h-5 text-violet-400 mx-auto mb-2" />
                  <p className="text-2xl font-heading font-bold gradient-text">{s.value}</p>
                  <p className="text-slate-400 text-xs mt-1">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">Core Capabilities</span>
            <h2 className="section-title mb-5">AI That Works <span className="gradient-text">Inside Every Interaction</span></h2>
            <p className="section-subtitle max-w-xl mx-auto">Not a bolt-on chatbot. A deep AI layer embedded into every stage of the support workflow.</p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.07}>
                <GlassCard className="h-full group" glow>
                  <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mb-4 group-hover:bg-violet-500/30 transition-colors">
                    <c.icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-white font-heading font-bold">{c.title}</h3>
                    <span className="text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-2 py-0.5 rounded-full whitespace-nowrap">{c.highlight}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{c.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-gradient-to-b from-transparent via-violet-950/10 to-transparent">
        <div className="container-max">
          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">How It Works</span>
            <h2 className="section-title mb-5">The AI Workflow <span className="gradient-text">From Contact to Close</span></h2>
          </ScrollReveal>
          <div className="relative max-w-4xl mx-auto">
            <div className="hidden md:block absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {workflow.map((w, i) => (
                <ScrollReveal key={w.step} delay={i * 0.08}>
                  <div className="glass-card p-6 relative">
                    <div className="text-4xl font-heading font-bold text-violet-500/20 mb-3">{w.step}</div>
                    <h3 className="text-white font-heading font-bold mb-2">{w.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{w.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">
              Integrates With Your <span className="gradient-text">Existing Stack</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto">No rip-and-replace. UpNoun AI layers on top of the platforms you already use.</p>
          </ScrollReveal>
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3">
              {integrations.map(tool => (
                <span key={tool} className="px-5 py-2.5 glass rounded-xl border border-white/10 text-slate-300 text-sm font-medium hover:border-violet-500/40 hover:text-violet-300 transition-colors cursor-default">
                  {tool}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="glass-card p-10 sm:p-14 text-center relative overflow-hidden border border-violet-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-indigo-600/10" />
              <div className="relative z-10">
                <Bot className="w-12 h-12 text-violet-400 mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3">
                  See the AI Difference in Action
                </h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                  Book a 30-minute live demo. We'll show you exactly how UpNoun AI would work inside your specific support environment.
                </p>
                <Link to="/contact" className="btn-primary inline-flex">
                  Book Live Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
