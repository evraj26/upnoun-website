import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Clock, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'
import { caseStudies } from './CaseStudyDetail'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

export default function CaseStudies() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Case Studies — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Case Studies</span>
            <h1 className="section-title mb-6">Real Clients.<br /><span className="gradient-text">Real Results.</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">Detailed breakdowns of how UpNoun transformed support operations for enterprise clients across industries.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max space-y-8">
          {caseStudies.map((c, i) => (
            <ScrollReveal key={c.id} delay={i * 0.08}>
              <Link to={`/case-studies/${c.id}`} className="block group">
                <GlassCard hover={false} className="relative overflow-hidden cursor-pointer group-hover:border-white/20 transition-all duration-300">
                  <div className={`absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b ${c.color}`} />
                  <div className="pl-6">
                    <div className="flex flex-wrap gap-3 mb-4 items-center justify-between">
                      <div className="flex flex-wrap gap-3 items-center">
                        <span className={`text-sm font-bold bg-gradient-to-r ${c.color} bg-clip-text text-transparent`}>{c.client}</span>
                        <span className="badge">{c.industry}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" />{c.timeline}</span>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-indigo-400 font-medium group-hover:gap-3 transition-all">
                        View Full Case Study <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mb-2">Challenge</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{c.challenge}</p>
                      </div>
                      <div>
                        <p className="text-xs text-indigo-400 font-semibold uppercase tracking-wider mb-2">Solution</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{c.solution}</p>
                      </div>
                      <div>
                        <p className="text-xs text-green-400 font-semibold uppercase tracking-wider mb-2">Results</p>
                        <div className="flex gap-4 flex-wrap">
                          {c.results.map(r => (
                            <div key={r.label} className="text-center">
                              <p className={`text-xl font-bold font-heading bg-gradient-to-r ${c.color} bg-clip-text text-transparent`}>{r.metric}</p>
                              <p className="text-xs text-slate-500">{r.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="sm:hidden mt-4 flex items-center gap-1.5 text-xs text-indigo-400 font-medium">
                      View Full Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="container-max mt-16">
          <div className="glass-card p-10 text-center">
            <h2 className="text-2xl font-heading font-bold text-white mb-4">Want to Be Our Next Case Study?</h2>
            <p className="text-slate-400 mb-6">Schedule a discovery call and let's build a success story together.</p>
            <Link to="/contact" className="btn-primary inline-flex">Schedule Discovery Call <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </ScrollReveal>
      </section>
    </motion.div>
  )
}
