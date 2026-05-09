import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ClipboardList, Users, Settings, Rocket, BarChart, RefreshCw } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'

const steps = [
  { icon: ClipboardList, step: '01', title: 'Discovery & Scoping', desc: 'We analyze your current operations, identify gaps, and define KPIs. No guesswork — pure data.', duration: '1-2 days' },
  { icon: Users, step: '02', title: 'Team Assembly', desc: 'Hand-picked agents with domain expertise. Trained on your processes, brand voice, and systems.', duration: '3-5 days' },
  { icon: Settings, step: '03', title: 'Technology Setup', desc: 'CRM integration, ticketing systems, and AI tools deployed. Full tech stack ready to go.', duration: '2-3 days' },
  { icon: Rocket, step: '04', title: 'Soft Launch', desc: 'Phased rollout with close monitoring, QA oversight, and rapid iteration on any issues.', duration: 'Week 2' },
  { icon: BarChart, step: '05', title: 'Full Operations', desc: 'Complete handover with real-time dashboards, executive reports, and weekly sync calls.', duration: 'Week 3' },
  { icon: RefreshCw, step: '06', title: 'Optimize & Scale', desc: 'Continuous improvement loops driven by data. Scale volume up or down with 48-hour notice.', duration: 'Ongoing' },
]

export default function ProcessTimeline() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800/30 to-transparent pointer-events-none" />

      <div className="container-max relative z-10" ref={ref}>
        <ScrollReveal className="text-center mb-16">
          <span className="badge mb-4 inline-flex">Our Process</span>
          <h2 className="section-title mb-5">
            From Day 1 to
            <br />
            <span className="gradient-text">Full Operations in 2 Weeks</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A battle-tested onboarding process that gets you live faster than any other BPO provider.
          </p>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Center line — desktop */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0
              return (
                <div
                  key={step.step}
                  className={`relative lg:flex lg:items-center lg:gap-8 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} mb-8`}
                >
                  {/* Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                    className="lg:w-[calc(50%-3rem)] glass-card p-6 group hover:-translate-y-1 transition-transform duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-glow-sm">
                        <step.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-white font-heading font-semibold">{step.title}</h3>
                          <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Center step number */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                    className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-dark-800 border-2 border-indigo-500/50 items-center justify-center shadow-glow-sm z-10"
                  >
                    <span className="text-indigo-400 font-bold text-sm font-heading">{step.step}</span>
                  </motion.div>

                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-[calc(50%-3rem)]" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
