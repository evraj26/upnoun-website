import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { BarChart3, Users, Settings, RefreshCw, Shield, Zap, CheckCircle, ArrowRight, TrendingUp, Database, Star, Clock } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const features = [
  { icon: Settings, title: 'Salesforce Administration', desc: 'Certified Salesforce admins handling configuration, user management, workflow automation, custom objects, and AppExchange integrations.', metrics: ['Certified admins', 'Flow automation', 'Custom objects'] },
  { icon: BarChart3, title: 'HubSpot Management', desc: 'Full HubSpot CRM and Marketing Hub administration — pipeline setup, email sequences, reporting dashboards, and deal stage optimization.', metrics: ['CRM + Marketing', 'Pipeline setup', 'Email sequences'] },
  { icon: Users, title: 'Zendesk Configuration', desc: 'Zendesk Support and Sell configuration, trigger and automation setup, custom views, SLA policies, and integration with your existing stack.', metrics: ['Support + Sell', 'SLA setup', 'Custom views'] },
  { icon: RefreshCw, title: 'Data Hygiene & Migration', desc: 'Systematic deduplication, field normalization, legacy data migration, and ongoing data quality monitoring to keep your CRM clean and reliable.', metrics: ['Deduplication', 'Migration', 'Ongoing hygiene'] },
  { icon: Zap, title: 'Custom Reporting', desc: 'Bespoke dashboards and reports built to your exact KPIs — pipeline velocity, rep performance, churn risk, CSAT, and revenue forecasting.', metrics: ['Custom dashboards', 'Pipeline KPIs', 'Forecast reports'] },
  { icon: Shield, title: 'Security & Compliance', desc: 'Role-based access controls, data retention policies, audit logging, and GDPR/SOC 2-compliant CRM configurations across all platforms.', metrics: ['RBAC', 'Audit logging', 'GDPR compliant'] },
]

const stats = [
  { value: '3', label: 'CRM Platforms Mastered', icon: Settings },
  { value: '40%', label: 'Avg. Adoption Increase', icon: TrendingUp },
  { value: '99.9%', label: 'Data Accuracy Rate', icon: CheckCircle },
  { value: '48hr', label: 'Onboarding Kickoff', icon: Clock },
]

const platforms = [
  { name: 'Salesforce', desc: 'Sales Cloud, Service Cloud, Marketing Cloud, CPQ', color: 'from-blue-500 to-cyan-500' },
  { name: 'HubSpot', desc: 'CRM, Marketing Hub, Sales Hub, Service Hub', color: 'from-orange-500 to-red-500' },
  { name: 'Zendesk', desc: 'Support, Sell, Guide, Chat', color: 'from-green-500 to-teal-500' },
  { name: 'Microsoft Dynamics', desc: 'Sales, Customer Service, Field Service', color: 'from-indigo-500 to-purple-500' },
  { name: 'Pipedrive', desc: 'CRM, Campaigns, LeadBooster', color: 'from-violet-500 to-pink-500' },
  { name: 'Freshworks', desc: 'Freshdesk, Freshsales, Freshservice', color: 'from-teal-500 to-cyan-500' },
]

const capabilities = [
  'CRM health audits with actionable remediation roadmap',
  'User training and adoption programs for new deployments',
  'Third-party integrations — ERP, marketing, billing systems',
  'Automated lead scoring and pipeline stage advancement',
  'Custom fields, layouts, and record types per team need',
  'Historical data imports with field mapping validation',
  'Recurring data quality checks and duplicate merging',
  'Executive-ready dashboards updated in real time',
]

export default function CRMManagement() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>CRM Management — UpNoun Global Solutions</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-teal-600/10 blur-3xl" />
        <div className="container-max relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="badge mb-6 inline-flex">CRM Management</span>
              <h1 className="section-title mb-6">
                Full-Service CRM
                <br /><span className="gradient-text">Administration & Reporting</span>
              </h1>
              <p className="section-subtitle mb-8 max-w-lg">
                Certified admins managing Salesforce, HubSpot, and Zendesk — from configuration and data hygiene to custom reporting and integrations.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary inline-flex">
                  Get Free CRM Audit <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="btn-secondary inline-flex">
                  View All Services
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop"
                  alt="CRM management dashboard"
                  className="w-full h-80 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-white font-heading font-bold text-lg">CRM That Works for You</p>
                  <p className="text-white/70 text-sm">Certified admins across 6 major platforms</p>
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
                  <s.icon className="w-6 h-6 text-teal-400 mx-auto mb-3" />
                  <p className="text-3xl font-heading font-bold text-white mb-1">{s.value}</p>
                  <p className="text-slate-400 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Platforms */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-12">
            <h2 className="section-title mb-4">Platforms We <span className="gradient-text">Master</span></h2>
            <p className="section-subtitle max-w-2xl mx-auto">Certified expertise across every major CRM platform — so you don't have to train us on your stack.</p>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
            {platforms.map((p, i) => (
              <ScrollReveal key={p.name} delay={i * 0.07}>
                <div className="glass-card p-5 text-center group cursor-default">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} mx-auto mb-3 flex items-center justify-center`}>
                    <Database className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-white font-heading font-bold text-sm mb-1">{p.name}</p>
                  <p className="text-slate-500 text-xs">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-12">
            <h2 className="section-title mb-4">Everything in One <span className="gradient-text">CRM Partnership</span></h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.07}>
                <GlassCard className="h-full" glow>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 p-0.5 mb-4">
                    <div className="w-full h-full rounded-xl bg-dark-800/80 flex items-center justify-center">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-white font-heading font-bold text-base mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{f.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {f.metrics.map(m => (
                      <span key={m} className="text-xs text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full">{m}</span>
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
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80&auto=format&fit=crop"
                  alt="CRM team"
                  className="w-full h-72 object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <h2 className="section-title mb-6">Full Scope of <span className="gradient-text">Services</span></h2>
              <ul className="space-y-3">
                {capabilities.map(c => (
                  <li key={c} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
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
              <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-cyan-600/10" />
              <div className="relative z-10">
                <h2 className="text-3xl font-heading font-bold text-white mb-4">Free CRM Health Audit</h2>
                <p className="text-slate-400 mb-6 max-w-xl mx-auto">We'll audit your current CRM setup and deliver a detailed findings report with recommendations — completely free, no strings attached.</p>
                <Link to="/contact" className="btn-primary inline-flex">
                  Claim Free Audit <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
