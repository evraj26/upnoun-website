import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, ArrowRight, TrendingUp, Clock, Users, CheckCircle, Target, Lightbulb } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

export const caseStudies = [
  {
    id: 'globaltech',
    client: 'GlobalTech Inc.',
    industry: 'Technology',
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'from-indigo-600/10 to-blue-600/10',
    timeline: '6 weeks to full deployment',
    teamSize: '180 agents',
    challenge: 'Fragmented support operations across 8 regional teams, 74% CSAT, $12M annual support cost.',
    challengeDetail: 'GlobalTech had organically grown their support operation across 8 regional offices with no unified platform, inconsistent processes, and wildly varying CSAT scores by region (52% to 89%). Total support spend had ballooned to $12M annually with no clear ROI measurement.',
    solution: 'Unified under UpNoun\'s AI-assisted support platform with centralized L1/L2/L3 structure.',
    solutionDetail: 'UpNoun conducted a 2-week operational audit, then designed a unified support architecture consolidating all 8 regional teams into a single UpNoun delivery center. We implemented AI-assisted triage, a unified knowledge base, and real-time QA monitoring across all contacts.',
    solutionSteps: [
      '2-week operational audit and process mapping across all 8 regions',
      'Unified Zendesk + Salesforce integration replacing 4 legacy systems',
      'AI-assisted triage reducing handle time by 40%',
      '180-agent deployment with 2-week ramp using compressed training program',
      'Real-time QA monitoring on 100% of contacts for first 60 days',
      'Monthly executive review cadence with full metrics transparency',
    ],
    results: [
      { metric: '97.4%', label: 'CSAT Score', prev: '74%' },
      { metric: '-63%', label: 'Cost Reduction', prev: '$12M → $4.4M' },
      { metric: '< 45s', label: 'Avg Handle Time', prev: '4.2 minutes' },
      { metric: '6 weeks', label: 'Full Deployment', prev: 'Projected 6 months' },
    ],
    quote: 'UpNoun transformed our support operation in 3 weeks. CSAT went from 74% to 97.4% and costs dropped 63%. The AI-assisted agents are a game changer.',
    quotePerson: 'Sarah Mitchell, COO, GlobalTech Inc.',
  },
  {
    id: 'finserve-pro',
    client: 'FinServe Pro',
    industry: 'Financial Services',
    color: 'from-purple-500 to-violet-500',
    bgColor: 'from-purple-600/10 to-violet-600/10',
    timeline: '3 weeks onboarding',
    teamSize: '120 agents',
    challenge: 'High volume inbound calls, compliance requirements, 40% FCR rate causing escalation overload.',
    challengeDetail: 'FinServe Pro\'s in-house team was handling 45,000 inbound calls/month with a 40% first-contact resolution rate. This meant 27,000 calls per month were being escalated, creating massive senior agent and supervisor burnout, compliance risk, and customer dissatisfaction.',
    solution: 'Deployed 120-seat inbound team with compliance-trained agents and real-time QA monitoring.',
    solutionDetail: 'UpNoun built a dedicated FinServe Pro pod with compliance-trained agents holding FINRA Series 6 knowledge. We implemented a structured escalation matrix, AI-assisted compliance checking on every interaction, and a real-time QA system flagging violations within seconds.',
    solutionSteps: [
      'Full compliance audit and custom training curriculum aligned to FINRA requirements',
      '120 compliance-certified agents deployed in 3 weeks',
      'AI compliance checker on 100% of voice and chat interactions',
      'Structured escalation matrix reducing unnecessary escalations by 78%',
      'SOC 2 Type II certified infrastructure for all data handling',
      'Daily compliance reporting to FinServe Pro risk team',
    ],
    results: [
      { metric: '89%', label: 'FCR Rate', prev: '40%' },
      { metric: '-78%', label: 'Escalations', prev: '27,000/mo → 5,940/mo' },
      { metric: 'SOC 2', label: 'Compliant', prev: 'Multiple gaps' },
      { metric: '3 weeks', label: 'Onboarding Time', prev: 'Projected 3 months' },
    ],
    quote: 'We evaluated 12 BPO providers before choosing UpNoun. Six months in, they\'re still exceeding every KPI. The consultative approach sets them apart.',
    quotePerson: 'James Rodriguez, VP Customer Experience, NexaCorp',
  },
  {
    id: 'retailmax',
    client: 'RetailMax',
    industry: 'Retail & eCommerce',
    color: 'from-orange-500 to-red-500',
    bgColor: 'from-orange-600/10 to-red-600/10',
    timeline: '48-hour peak scaling',
    teamSize: '50→300 agents',
    challenge: 'Peak season spikes overwhelming 50-agent team. Average wait times of 18 minutes.',
    challengeDetail: 'RetailMax\'s Black Friday and holiday season created 6x volume spikes that their 50-agent team couldn\'t handle. 18-minute average wait times, abandoned cart rates spiking 40%, and social media complaints going viral every peak season were destroying brand value.',
    solution: 'Elastic BPO model with UpNoun scaling team from 50 to 300 agents in 48 hours during peaks.',
    solutionDetail: 'UpNoun designed an elastic capacity model with a permanent base of 50 agents managing day-to-day volume, and a pre-trained surge pool of 250 additional agents on standby. When RetailMax triggers a scale event, UpNoun deploys within 48 hours — with full product training already complete.',
    solutionSteps: [
      'Permanent base team of 50 agents for standard operations',
      '250-agent surge pool with annual product training completed in advance',
      '48-hour scale SLA contractually guaranteed for any volume up to 300 agents',
      'Shared capacity model reducing surge cost by 35% vs dedicated bench',
      'Real-time volume monitoring with automated scale triggers',
      'Post-season debrief and knowledge refresh program',
    ],
    results: [
      { metric: '2 min', label: 'Peak Wait Time', prev: '18 minutes' },
      { metric: '300%', label: 'Scale Achieved', prev: '50 → 300 agents' },
      { metric: '99.2%', label: 'CSAT Peak Season', prev: '71% prior year' },
      { metric: '48 hours', label: 'Scale Speed', prev: 'Was impossible' },
    ],
    quote: 'During our peak season, UpNoun scaled from 50 to 300 agents in 48 hours. Flawless execution, zero degradation in quality.',
    quotePerson: 'David Kim, CEO, RetailMax',
  },
  {
    id: 'healthsys',
    client: 'HealthSys',
    industry: 'Healthcare',
    color: 'from-rose-500 to-pink-500',
    bgColor: 'from-rose-600/10 to-pink-600/10',
    timeline: '4 weeks, zero incidents',
    teamSize: '85 agents',
    challenge: 'HIPAA compliance gaps, patient data risks, and poor patient satisfaction scores (64% CSAT).',
    challengeDetail: 'HealthSys had identified 14 HIPAA compliance gaps in their legacy support operation after an internal audit. Patient satisfaction was at 64% CSAT, appointment no-show rates were high, and a recent security incident had created board-level anxiety about their patient data handling.',
    solution: 'HIPAA-trained patient support team with encrypted communication and full audit trail.',
    solutionDetail: 'UpNoun built a dedicated HealthSys support pod on HIPAA-compliant infrastructure with end-to-end encrypted communications, BAA (Business Associate Agreement) in place, and an 85-agent team completing HealthSys\'s custom HIPAA training program before handling any patient contacts.',
    solutionSteps: [
      'Full BAA executed with HIPAA-compliant infrastructure audit',
      'End-to-end encrypted communication channels for all patient interactions',
      '85 agents completing 40-hour custom HIPAA certification training',
      'Zero data access — agents see de-identified tickets only',
      'Full audit trail on every patient interaction for compliance reporting',
      'Monthly HIPAA compliance review with HealthSys security team',
    ],
    results: [
      { metric: '96.8%', label: 'Patient CSAT', prev: '64%' },
      { metric: '100%', label: 'HIPAA Compliant', prev: '14 gaps identified' },
      { metric: '0', label: 'Data Incidents', prev: '1 in prior year' },
      { metric: '4 weeks', label: 'Deployment Time', prev: 'Projected 6 months' },
    ],
    quote: 'HIPAA compliance without sacrifice in quality — that\'s UpNoun. Patient satisfaction scores are the highest we\'ve ever recorded.',
    quotePerson: 'Laura Hoffmann, VP Operations, HealthSys',
  },
]

export default function CaseStudyDetail() {
  const { id } = useParams()
  const study = caseStudies.find(c => c.id === id)

  if (!study) {
    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <div className="min-h-screen flex items-center justify-center flex-col gap-4 pt-24">
          <p className="text-slate-400 text-xl">Case study not found</p>
          <Link to="/case-studies" className="btn-primary inline-flex">← Back to Case Studies</Link>
        </div>
      </motion.div>
    )
  }

  const currentIndex = caseStudies.findIndex(c => c.id === id)
  const prevStudy = caseStudies[currentIndex - 1] || null
  const nextStudy = caseStudies[currentIndex + 1] || null

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>{study.client} Case Study — UpNoun</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className={`absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-gradient-to-br ${study.bgColor} blur-3xl`} />
        <div className="container-max relative z-10">
          <ScrollReveal>
            <Link to="/case-studies" className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 text-sm mb-8 transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Case Studies
            </Link>
            <div className="flex flex-wrap gap-3 mb-5">
              <span className={`text-sm font-bold bg-gradient-to-r ${study.color} bg-clip-text text-transparent`}>{study.client}</span>
              <span className="badge">{study.industry}</span>
              <span className="text-xs text-slate-500 flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full"><Clock className="w-3 h-3" />{study.timeline}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white leading-tight mb-6">
              How UpNoun Transformed<br />
              <span className={`bg-gradient-to-r ${study.color} bg-clip-text text-transparent`}>{study.client}</span>'s Support Operation
            </h1>
            <div className="flex flex-wrap gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-indigo-400" />{study.teamSize}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-indigo-400" />{study.timeline}</span>
              <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-green-400" />{study.industry}</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Results Bar */}
      <section className="py-10 px-4 border-y border-white/10 bg-white/3">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {study.results.map((r, i) => (
              <ScrollReveal key={i} delay={i * 0.07} className="text-center">
                <p className={`text-3xl md:text-4xl font-extrabold font-heading bg-gradient-to-r ${study.color} bg-clip-text text-transparent leading-none mb-1`}>{r.metric}</p>
                <p className="text-white text-sm font-semibold mb-1">{r.label}</p>
                <p className="text-slate-500 text-xs">Previously: {r.prev}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding px-4">
        <div className="container-max max-w-4xl mx-auto space-y-8">

          {/* Challenge */}
          <ScrollReveal>
            <GlassCard>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-red-400" />
                </div>
                <h2 className="text-xl font-heading font-bold text-white">The Challenge</h2>
              </div>
              <p className="text-lg text-slate-300 mb-3 font-medium">{study.challenge}</p>
              <p className="text-slate-400 leading-relaxed">{study.challengeDetail}</p>
            </GlassCard>
          </ScrollReveal>

          {/* Solution */}
          <ScrollReveal>
            <GlassCard>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-indigo-400" />
                </div>
                <h2 className="text-xl font-heading font-bold text-white">The UpNoun Solution</h2>
              </div>
              <p className="text-lg text-slate-300 mb-5 font-medium">{study.solution}</p>
              <p className="text-slate-400 leading-relaxed mb-6">{study.solutionDetail}</p>
              <div className="space-y-2.5">
                {study.solutionSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-slate-400">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    {step}
                  </div>
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>

          {/* Quote */}
          <ScrollReveal>
            <div className={`glass-card p-8 border border-transparent bg-gradient-to-br ${study.bgColor} relative overflow-hidden`}>
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${study.color}`} />
              <p className="text-white text-lg leading-relaxed italic mb-4 pl-4">"{study.quote}"</p>
              <p className={`text-sm font-semibold pl-4 bg-gradient-to-r ${study.color} bg-clip-text text-transparent`}>{study.quotePerson}</p>
            </div>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal>
            <div className="glass-card p-10 text-center">
              <h2 className="text-2xl font-heading font-bold text-white mb-3">Want Similar Results?</h2>
              <p className="text-slate-400 mb-6">Schedule a discovery call and let's build your success story.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/contact" className="btn-primary inline-flex">Book Discovery Call <ArrowRight className="w-4 h-4" /></Link>
                <Link to="/case-studies" className="btn-secondary inline-flex">More Case Studies</Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Prev / Next */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-10">
            {prevStudy ? (
              <Link to={`/case-studies/${prevStudy.id}`} className="glass-card p-5 group hover:border-indigo-500/40 transition-all">
                <p className="text-xs text-slate-500 mb-2 flex items-center gap-1"><ArrowLeft className="w-3 h-3" /> Previous</p>
                <p className="text-sm text-white font-semibold group-hover:text-indigo-300 transition-colors">{prevStudy.client}</p>
                <p className="text-xs text-slate-500">{prevStudy.industry}</p>
              </Link>
            ) : <div />}
            {nextStudy ? (
              <Link to={`/case-studies/${nextStudy.id}`} className="glass-card p-5 group hover:border-indigo-500/40 transition-all text-right">
                <p className="text-xs text-slate-500 mb-2 flex items-center gap-1 justify-end">Next <ArrowRight className="w-3 h-3" /></p>
                <p className="text-sm text-white font-semibold group-hover:text-indigo-300 transition-colors">{nextStudy.client}</p>
                <p className="text-xs text-slate-500">{nextStudy.industry}</p>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
