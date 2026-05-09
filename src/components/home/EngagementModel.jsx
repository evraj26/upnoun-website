import { motion } from 'framer-motion'
import { FileText, Search, Map, GraduationCap, Settings, TestTube, Rocket, MessageSquare, RefreshCw } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'

const steps = [
  {
    icon: FileText,
    title: 'Paperwork & NDA',
    desc: 'We start with confidentiality agreements and engagement contracts — protecting your data and business from day one.',
    badge: 'Day 1',
  },
  {
    icon: Search,
    title: 'Discovery Session',
    desc: 'Deep-dive workshops with your team to fully understand your workflows, pain points, tools, and success metrics.',
    badge: 'Week 1',
  },
  {
    icon: Map,
    title: 'Solution Planning',
    desc: 'We engineer a custom roadmap — team structure, SLAs, KPIs, tech stack, and communication cadence tailored to you.',
    badge: 'Week 1–2',
  },
  {
    icon: GraduationCap,
    title: 'Team Training',
    desc: 'Your dedicated agents undergo intensive domain training, brand voice immersion, and tool certification programs.',
    badge: 'Week 2–3',
  },
  {
    icon: Settings,
    title: 'Infrastructure Setup',
    desc: 'We configure your CRM integrations, helpdesk systems, reporting dashboards, and secure communication channels.',
    badge: 'Week 3',
  },
  {
    icon: TestTube,
    title: 'Quality Testing',
    desc: 'Comprehensive QA runs with simulated workloads, edge case testing, and stakeholder review before going live.',
    badge: 'Week 3–4',
  },
  {
    icon: Rocket,
    title: 'Go Live',
    desc: 'Seamless launch day with dedicated war-room support, real-time monitoring, and rapid response protocols.',
    badge: 'Week 4',
  },
  {
    icon: MessageSquare,
    title: 'Feedback Loop',
    desc: 'Weekly syncs, monthly business reviews, and an always-open feedback channel ensure alignment at every level.',
    badge: 'Ongoing',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Improvement',
    desc: 'Data-driven optimizations, AI model updates, and process refinements delivered quarterly to keep you ahead.',
    badge: 'Ongoing',
  },
]

export default function EngagementModel() {
  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">

        {/* Banner image */}
        <ScrollReveal className="mb-14">
          <div className="relative rounded-3xl overflow-hidden h-64 sm:h-72 shadow-xl">
            {/* Original image — faces visible on right side */}
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=80&auto=format&fit=crop"
              alt="Onboarding process"
              className="w-full h-full object-cover"
              style={{ objectPosition: '60% 20%' }}
              loading="lazy"
            />
            {/* Strong left overlay so text is always readable */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(49,46,129,0.97) 0%, rgba(49,46,129,0.92) 30%, rgba(49,46,129,0.70) 55%, rgba(49,46,129,0.15) 80%, transparent 100%)' }} />
            {/* Dark top/bottom vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

            {/* Text content — left aligned */}
            <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-14 max-w-2xl">
              <span className="inline-flex px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider mb-4 w-fit">
                Our Process
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white drop-shadow-lg leading-tight">
                From Onboarding to{' '}
                <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
                  Operational Excellence
                </span>
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-3 max-w-lg leading-relaxed">
                A proven 9-step model — from paperwork to a high-performing team in as little as 4 weeks.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Steps grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <ScrollReveal key={step.title} delay={i * 0.07}>
              <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.22 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 relative group cursor-default h-full hover:shadow-xl transition-all duration-300">
                <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 font-heading font-bold text-xs">{i + 1}</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-4 group-hover:bg-indigo-100 transition-colors">
                  <step.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 mb-3">
                  {step.badge}
                </span>
                <h3 className="text-gray-900 font-heading font-bold text-base mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Stats row */}
        <ScrollReveal delay={0.4} className="mt-12">
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1400&q=80&auto=format&fit=crop" alt="Team success" className="w-full h-28 object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 via-purple-900/80 to-pink-900/70" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-wrap justify-center gap-12 sm:gap-20">
                {[{ value: '4 weeks', label: 'Average go-live time' }, { value: '98%', label: 'On-time delivery rate' }, { value: '500+', label: 'Successful onboardings' }].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="font-heading font-bold text-3xl text-white drop-shadow-lg">{value}</p>
                    <p className="text-white/70 text-sm mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
