import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Star, Quote } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const testimonials = [
  { name: 'Sarah Mitchell', role: 'COO', company: 'GlobalTech Inc.', avatar: 'SM', rating: 5, text: 'UpNoun transformed our support operation in 3 weeks. CSAT went from 74% to 97.4% and costs dropped 63%. The AI-assisted agents are a game changer.', result: 'CSAT 74% → 97.4%', industry: 'Technology' },
  { name: 'James Rodriguez', role: 'VP Customer Experience', company: 'NexaCorp', avatar: 'JR', rating: 5, text: 'We evaluated 12 BPO providers before choosing UpNoun. Six months in, they\'re still exceeding every KPI. The consultative approach sets them apart.', result: '40% faster resolution', industry: 'Finance' },
  { name: 'Aisha Patel', role: 'Head of Digital Ops', company: 'Vertex Solutions', avatar: 'AP', rating: 5, text: 'UpNoun had our 200-seat program running with full integrations in 12 days. The real-time analytics dashboard alone was worth the switch.', result: 'Live in 12 days', industry: 'SaaS' },
  { name: 'Michael Chen', role: 'CTO', company: 'CloudNine Labs', avatar: 'MC', rating: 5, text: 'Their L3 engineers are world-class. They resolved in one day what our internal team had been struggling with for weeks.', result: '60% cost savings', industry: 'Technology' },
  { name: 'Emily Sorensen', role: 'Director of Customer Success', company: 'FinServe Pro', avatar: 'ES', rating: 5, text: 'In fintech, compliance and accuracy are non-negotiable. UpNoun\'s ISO 27001 and SOC 2 certifications gave us complete confidence.', result: '99.99% accuracy', industry: 'Finance' },
  { name: 'David Kim', role: 'CEO', company: 'RetailMax', avatar: 'DK', rating: 5, text: 'During our peak season, UpNoun scaled from 50 to 300 agents in 48 hours. Flawless execution, zero degradation in quality.', result: 'Scale in 48 hours', industry: 'Retail' },
  { name: 'Laura Hoffmann', role: 'VP Operations', company: 'HealthSys', avatar: 'LH', rating: 5, text: 'HIPAA compliance without sacrifice in quality — that\'s UpNoun. Patient satisfaction scores are the highest we\'ve ever recorded.', result: 'Highest CSAT ever', industry: 'Healthcare' },
  { name: 'Carlos Mendes', role: 'Chief Digital Officer', company: 'LogiCore', avatar: 'CM', rating: 5, text: 'Shipment exception management is complex. UpNoun built a custom workflow that reduced complaint escalations by 78%.', result: '-78% escalations', industry: 'Logistics' },
]

export default function Testimonials() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Client Testimonials — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Client Stories</span>
            <h1 className="section-title mb-6">500+ Enterprises.<br /><span className="gradient-text">One Common Experience.</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">Don't take our word for it. Here's what enterprise leaders say after working with UpNoun.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="flex flex-wrap gap-5 justify-center mt-10">
            {[['4.9/5', 'Gartner Peer Insights'], ['98%', 'Client Renewal Rate'], ['500+', 'Reviews Published'], ['0', 'Escalated Complaints']].map(([val, label]) => (
              <div key={label} className="glass-card px-6 py-4 text-center">
                <p className="text-2xl font-bold gradient-text font-heading">{val}</p>
                <p className="text-xs text-slate-400 mt-1">{label}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 0.06}>
                <GlassCard className="h-full relative overflow-hidden" glow>
                  <Quote className="absolute top-4 right-4 w-12 h-12 text-indigo-500/10" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({length: t.rating}).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-6 text-sm">"{t.text}"</p>
                  <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold font-heading">
                        {t.avatar}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm font-heading">{t.name}</p>
                        <p className="text-slate-500 text-xs">{t.role} · {t.company}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-2 py-1 rounded-full">{t.result}</span>
                      <span className="text-xs text-slate-500 bg-white/5 border border-white/10 px-2 py-1 rounded-full">{t.industry}</span>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
