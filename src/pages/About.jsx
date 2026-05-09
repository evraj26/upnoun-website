import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Target, Eye, Heart, Award, Users, Globe, TrendingUp, Shield } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const leadership = [
  { name: 'Alexander Reid', role: 'Chief Executive Officer', bio: '20+ years in global outsourcing. Former VP at Accenture BPO.', initials: 'AR' },
  { name: 'Priya Sharma', role: 'Chief Technology Officer', bio: 'Ex-Google engineer. Built AI platforms serving 100M+ users.', initials: 'PS' },
  { name: 'Marcus Webb', role: 'Chief Operating Officer', bio: 'Scaled operations at Teleperformance across 15 countries.', initials: 'MW' },
  { name: 'Sophia Chen', role: 'Chief Revenue Officer', bio: 'Led enterprise sales at Concentrix to $2B+ revenue.', initials: 'SC' },
]

const values = [
  { icon: Target, title: 'Excellence First', desc: 'We hold ourselves to the highest standards in every interaction.' },
  { icon: Heart, title: 'Client Obsession', desc: 'Your success is our only metric. Nothing else matters.' },
  { icon: Shield, title: 'Integrity Always', desc: 'Transparent, ethical, and accountable in everything we do.' },
  { icon: TrendingUp, title: 'Continuous Innovation', desc: 'We invest 15% of revenue into R&D and technology advancement.' },
]

const milestones = [
  { year: '2010', event: 'Founded in New York with 50 agents' },
  { year: '2013', event: 'Opened first Asia-Pacific delivery center in Manila' },
  { year: '2016', event: 'Achieved ISO 27001 certification · 1,000+ team members' },
  { year: '2018', event: 'Launched AI-Assisted Support platform' },
  { year: '2020', event: 'Expanded to 40+ countries · SOC 2 Type II certified' },
  { year: '2022', event: 'Crossed 10,000 agent milestone · $500M in client savings delivered' },
  { year: '2024', event: '500+ enterprise clients · Gartner Magic Quadrant recognition' },
]

export default function About() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet>
        <title>About UpNoun — Enterprise BPO & Tech Support</title>
      </Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-600/10 blur-3xl" />
        </div>
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">About UpNoun</span>
            <h1 className="section-title mb-6">
              Built to Power
              <br />
              <span className="gradient-text">Global Enterprises</span>
            </h1>
            <p className="section-subtitle max-w-3xl mx-auto">
              Since 2010, UpNoun has been the trusted partner for enterprise companies seeking
              world-class BPO and technical support. We don't just manage operations — we transform them.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Target, title: 'Our Mission', text: 'To make enterprise-grade support accessible to every business, powering growth through people, process, and technology.' },
              { icon: Eye, title: 'Our Vision', text: 'To be the world\'s most trusted outsourcing partner — where every client feels like our only client.' },
              { icon: Award, title: 'Our Standard', text: '99.99% uptime. Sub-30s response. 98.5% CSAT. These aren\'t aspirations — they\'re our contractual commitments.' },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <GlassCard className="text-center h-full" glow>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-white font-heading font-bold text-lg mb-3">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent">
        <div className="container-max">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Our Core <span className="gradient-text">Values</span>
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <GlassCard className="h-full" glow>
                  <v.icon className="w-8 h-8 text-indigo-400 mb-4" />
                  <h3 className="text-white font-heading font-bold mb-2">{v.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Leadership <span className="gradient-text">Team</span>
            </h2>
            <p className="section-subtitle max-w-xl mx-auto">
              Industry veterans who've built and scaled some of the world's largest BPO operations.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {leadership.map((l, i) => (
              <ScrollReveal key={l.name} delay={i * 0.1}>
                <GlassCard className="text-center h-full" glow>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold font-heading mx-auto mb-4 shadow-glow">
                    {l.initials}
                  </div>
                  <h3 className="text-white font-heading font-bold mb-1">{l.name}</h3>
                  <p className="text-indigo-400 text-sm mb-3 font-medium">{l.role}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">{l.bio}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
          </ScrollReveal>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <ScrollReveal key={m.year} delay={i * 0.07} variant="fadeLeft">
                  <div className="flex gap-6 items-start pl-2">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-xs font-bold text-white font-heading flex-shrink-0 shadow-glow-sm">
                        {m.year.slice(2)}
                      </div>
                    </div>
                    <div className="glass-card p-4 flex-1">
                      <span className="text-indigo-400 text-sm font-semibold">{m.year}</span>
                      <p className="text-slate-300 mt-1 text-sm">{m.event}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
