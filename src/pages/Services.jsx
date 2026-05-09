import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Headphones, Users, PhoneIncoming, PhoneOutgoing, MessageSquare, Mail, Server, UserCheck, Database, Bot, Cloud, BarChart3, ArrowRight, CheckCircle } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const services = [
  {
    icon: Headphones,
    title: 'Technical Support',
    category: 'IT Services',
    desc: 'L1/L2/L3 enterprise technical support with 24/7 coverage. Sub-30 second response time guaranteed.',
    features: ['Level 1/2/3 support', 'Remote troubleshooting', '50+ platform expertise', '24/7/365 coverage'],
    color: 'from-indigo-500 to-blue-500',
    path: '/tech-support',
  },
  {
    icon: Users,
    title: 'Customer Support',
    category: 'BPO',
    desc: 'Multichannel customer service that builds loyalty and drives retention across all touchpoints.',
    features: ['Voice & non-voice', 'Omnichannel CX', 'CSAT optimization', 'Brand alignment'],
    color: 'from-purple-500 to-pink-500',
    path: '/customer-support',
  },
  {
    icon: PhoneIncoming,
    title: 'Inbound Process',
    category: 'BPO',
    desc: 'Expert inbound call handling with IVR management, intelligent routing, and first-call resolution focus.',
    features: ['IVR management', 'Smart routing', 'FCR optimization', 'Quality monitoring'],
    color: 'from-cyan-500 to-teal-500',
    path: '/bpo-solutions',
  },
  {
    icon: PhoneOutgoing,
    title: 'Outbound Process',
    category: 'BPO',
    desc: 'Results-driven outbound campaigns for sales, collections, surveys, and customer retention.',
    features: ['Lead generation', 'Sales campaigns', 'Retention calls', 'Compliance ready'],
    color: 'from-orange-500 to-red-500',
    path: '/bpo-solutions',
  },
  {
    icon: MessageSquare,
    title: 'Live Chat Support',
    category: 'Digital',
    desc: 'Real-time chat agents with AI-assist that resolves 85% of queries without escalation.',
    features: ['AI-assisted agents', 'Co-browsing', 'Chat analytics', 'Multi-language'],
    color: 'from-green-500 to-emerald-500',
    path: '/live-chat',
  },
  {
    icon: Mail,
    title: 'Email Support',
    category: 'Digital',
    desc: 'Professional email management with guaranteed 2-hour SLA response and 98% first-reply resolution.',
    features: ['2hr SLA', 'Template library', 'Ticket tracking', 'Escalation flows'],
    color: 'from-blue-500 to-cyan-500',
    path: '/email-support',
  },
  {
    icon: Server,
    title: 'Remote IT Helpdesk',
    category: 'IT Services',
    desc: 'Comprehensive remote IT support covering networks, software, hardware, and cloud infrastructure.',
    features: ['Network monitoring', 'Patch management', 'Asset tracking', 'Incident response'],
    color: 'from-violet-500 to-purple-500',
    path: '/tech-support',
  },
  {
    icon: UserCheck,
    title: 'Virtual Assistance',
    category: 'Admin',
    desc: 'Skilled virtual assistants handling admin, scheduling, research, and operational tasks.',
    features: ['Calendar management', 'Research tasks', 'Data processing', 'Report generation'],
    color: 'from-rose-500 to-pink-500',
    path: '/virtual-assistance',
  },
  {
    icon: Database,
    title: 'Data Entry Services',
    category: 'Data',
    desc: 'Accurate, high-volume data entry and processing with 99.8% accuracy SLA guarantee.',
    features: ['99.8% accuracy', 'High volume', 'Format conversion', 'Quality checks'],
    color: 'from-amber-500 to-orange-500',
    path: '/data-entry',
  },
  {
    icon: Bot,
    title: 'AI Assisted Support',
    category: 'AI',
    desc: 'Intelligent automation layered with human expertise for next-generation support delivery.',
    features: ['Sentiment analysis', 'Auto-routing', 'Knowledge base AI', 'Predictive CSAT'],
    color: 'from-indigo-500 to-violet-500',
    path: '/ai-support',
  },
  {
    icon: Cloud,
    title: 'Cloud Support',
    category: 'IT Services',
    desc: 'AWS, Azure, GCP cloud management, monitoring, cost optimization, and incident response.',
    features: ['Multi-cloud support', 'Cost optimization', '24/7 monitoring', 'Security patching'],
    color: 'from-sky-500 to-blue-500',
    path: '/tech-support',
  },
  {
    icon: BarChart3,
    title: 'CRM Management',
    category: 'Data',
    desc: 'Full-service Salesforce, HubSpot, and Zendesk CRM administration, reporting, and customization.',
    features: ['Salesforce admin', 'HubSpot management', 'Custom reporting', 'Data hygiene'],
    color: 'from-teal-500 to-cyan-500',
    path: '/crm-management',
  },
]

const categories = ['All', 'IT Services', 'BPO', 'Digital', 'AI', 'Data', 'Admin']

export default function Services() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet>
        <title>Services — UpNoun BPO & Tech Support</title>
      </Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Our Services</span>
            <h1 className="section-title mb-6">
              Enterprise Services for
              <br />
              <span className="gradient-text">Every Business Need</span>
            </h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              12 specialized service lines backed by 15,000+ expert agents,
              AI technology, and 14 years of enterprise experience.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} delay={i * 0.05} variant="fadeUp">
                <Link to={svc.path}>
                  <GlassCard className="h-full group" glow>
                    <div className="flex items-start justify-between mb-5">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.color} p-0.5`}>
                        <div className="w-full h-full rounded-xl bg-dark-800/80 flex items-center justify-center">
                          <svc.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <span className="text-xs text-slate-500 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                        {svc.category}
                      </span>
                    </div>

                    <h3 className="text-white font-heading font-bold text-lg mb-2 group-hover:text-indigo-300 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">{svc.desc}</p>

                    <ul className="space-y-1.5 mb-5">
                      {svc.features.map(f => (
                        <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                          <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center gap-1.5 text-sm text-indigo-400 font-medium mt-auto group-hover:gap-3 transition-all">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </div>
                  </GlassCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal>
            <div className="glass-card p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-purple-600/10" />
              <div className="relative z-10">
                <h2 className="text-3xl font-heading font-bold text-white mb-4">
                  Not Sure Which Service Fits?
                </h2>
                <p className="text-slate-400 mb-6 max-w-xl mx-auto">
                  Our enterprise team will analyze your operations and recommend the exact combination of services for your needs.
                </p>
                <Link to="/contact" className="btn-primary inline-flex">
                  Get Free Assessment <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
