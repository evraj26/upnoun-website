import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { UserCheck, Calendar, FileText, Mail, BarChart3, Globe, CheckCircle, ArrowRight, Briefcase, Clock, DollarSign, Zap } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const services = [
  { icon: Calendar, title: 'Calendar & Schedule Management', desc: 'Full diary management, meeting coordination across time zones, travel booking, and proactive schedule optimization. Your VA owns your calendar so you own your focus.', tags: ['Multi-timezone', 'Conflict resolution', 'Travel coordination'] },
  { icon: Mail, title: 'Email & Inbox Management', desc: 'Inbox triage, priority flagging, draft responses, newsletter unsubscribes, and systematic folder organization. Never miss a critical message buried in clutter again.', tags: ['Inbox zero', 'Response drafts', 'Priority tagging'] },
  { icon: FileText, title: 'Research & Reporting', desc: 'Market research, competitor analysis, industry reports, data compilation, and presentation building. Deep, accurate research delivered to your specs on demand.', tags: ['Market analysis', 'Data compilation', 'Deck creation'] },
  { icon: BarChart3, title: 'Data Entry & CRM Updates', desc: 'Accurate, fast data entry across Salesforce, HubSpot, Airtable, and custom systems. Contact enrichment, deal updates, and database hygiene at high volume.', tags: ['CRM management', 'Data hygiene', '99.8% accuracy'] },
  { icon: Globe, title: 'Social Media Management', desc: 'Content scheduling, community engagement, DM management, performance reporting, and hashtag research. Maintain a consistent presence without the daily grind.', tags: ['Content scheduling', 'Engagement', 'Analytics'] },
  { icon: Briefcase, title: 'Project Coordination', desc: 'Asana, Monday, Trello, and Notion project management. Task tracking, deadline monitoring, stakeholder updates, and cross-team coordination handled end-to-end.', tags: ['Task tracking', 'Stakeholder updates', 'Deadline management'] },
]

const benefits = [
  { icon: DollarSign, title: 'Save Up to 78%', desc: 'vs. hiring a full-time executive assistant with salary, benefits, office space, and equipment.' },
  { icon: Clock, title: 'Start in 48 Hours', desc: 'Your dedicated VA is briefed, onboarded, and handling tasks within two business days of signing.' },
  { icon: UserCheck, title: 'Handpicked Match', desc: 'We match you with a VA based on your industry, tools, communication style, and specific skill requirements.' },
  { icon: Globe, title: 'Your Timezone', desc: 'Your VA works your business hours — whether that\'s New York, London, Dubai, or Sydney.' },
]

const tools = [
  'G Suite', 'Microsoft 365', 'Slack', 'Zoom', 'Asana', 'Monday.com', 'Trello', 'Notion',
  'Salesforce', 'HubSpot', 'Airtable', 'Canva', 'Hootsuite', 'Buffer', 'Calendly', 'Loom',
]

const profiles = [
  { title: 'Executive VA', best: 'C-suite & senior leaders', skills: ['Strategic calendar management', 'Board prep & minutes', 'Stakeholder communications', 'Executive travel logistics', 'Confidential document handling'] },
  { title: 'Operations VA', best: 'Operations & project teams', skills: ['Project tracking & reporting', 'Process documentation', 'Vendor management', 'Data analysis', 'Meeting facilitation'] },
  { title: 'Marketing VA', best: 'Marketing departments', skills: ['Social media management', 'Content scheduling', 'Email campaign support', 'Analytics reporting', 'Influencer outreach'] },
]

export default function VirtualAssistance() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Virtual Assistance Services — UpNoun</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-teal-950/20 to-dark-900" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-teal-600/10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-cyan-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Virtual Assistance</span>
            <h1 className="section-title mb-6">
              Your Dedicated VA.<br />
              <span className="gradient-text">Ready in 48 Hours.</span>
            </h1>
            <p className="section-subtitle max-w-2xl mx-auto mb-8">
              Highly skilled virtual assistants who handle the admin, research, scheduling, and operational
              tasks that drain your focus — so you can invest your time where it actually drives growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex">
                Hire Your VA Today <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex">
                Book Discovery Call
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.title} delay={i * 0.1}>
                <GlassCard className="text-center h-full" glow>
                  <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center mx-auto mb-4">
                    <b.icon className="w-6 h-6 text-teal-400" />
                  </div>
                  <h3 className="text-white font-heading font-bold text-lg mb-2">{b.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{b.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">What Your VA Can Handle</span>
            <h2 className="section-title mb-5">From Admin to Strategy — <span className="gradient-text">We've Got It Covered</span></h2>
            <p className="section-subtitle max-w-xl mx-auto">Our VAs are specialists, not generalists. Each is matched to your specific needs and business context.</p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.07}>
                <GlassCard className="h-full" glow>
                  <div className="w-11 h-11 rounded-xl bg-teal-500/20 flex items-center justify-center mb-4">
                    <s.icon className="w-5 h-5 text-teal-400" />
                  </div>
                  <h3 className="text-white font-heading font-bold mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{s.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map(t => (
                      <span key={t} className="text-xs text-teal-400 bg-teal-400/10 border border-teal-400/20 px-2.5 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* VA Profiles */}
      <section className="section-padding bg-gradient-to-b from-transparent via-teal-950/10 to-transparent">
        <div className="container-max">
          <ScrollReveal className="text-center mb-14">
            <h2 className="section-title mb-5">Choose Your <span className="gradient-text">VA Profile</span></h2>
            <p className="section-subtitle max-w-xl mx-auto">We match you with a specialist VA profile based on your role and business needs.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {profiles.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.1}>
                <GlassCard className="h-full" glow>
                  <div className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/15 text-teal-300 border border-teal-500/20 mb-4">
                    Best for: {p.best}
                  </div>
                  <h3 className="text-white font-heading font-bold text-xl mb-4">{p.title}</h3>
                  <div className="space-y-3">
                    {p.skills.map(sk => (
                      <div key={sk} className="flex items-center gap-2.5">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{sk}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="btn-secondary mt-6 justify-center py-2.5 text-sm">
                    Hire This Profile
                  </Link>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">
              Proficient in the <span className="gradient-text">Tools You Use</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto">Our VAs are certified on all major productivity, CRM, and project management platforms.</p>
          </ScrollReveal>
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map(tool => (
                <span key={tool} className="px-4 py-2 glass rounded-xl border border-white/10 text-slate-300 text-sm font-medium hover:border-teal-500/40 hover:text-teal-300 transition-colors cursor-default">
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
            <div className="glass-card p-10 sm:p-14 text-center relative overflow-hidden border border-teal-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-600/8 to-cyan-600/8" />
              <div className="relative z-10">
                <Zap className="w-10 h-10 text-teal-400 mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3">
                  Reclaim Your Focus. Start Today.
                </h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                  Tell us what you need. We'll match you with the right VA and have them onboarded within 48 hours.
                </p>
                <Link to="/contact" className="btn-primary inline-flex">
                  Hire Your VA <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
