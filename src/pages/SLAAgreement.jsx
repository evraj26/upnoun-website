import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { FileText, Clock, Shield, AlertTriangle, CheckCircle, ChevronRight, BarChart3, TrendingUp } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const slaMetrics = [
  { metric: 'System Availability', target: '99.99%', measurement: 'Monthly rolling average', consequence: 'Service credits issued' },
  { metric: 'Voice Response Time', target: '< 30 seconds', measurement: 'Per interaction, 24/7', consequence: 'Credit per breach event' },
  { metric: 'Chat Response Time', target: '< 15 seconds', measurement: 'First agent response', consequence: 'Credit per breach event' },
  { metric: 'Email Response Time', target: '< 2 hours', measurement: 'Business hours & 24/7 options', consequence: 'Credit per breach event' },
  { metric: 'Ticket Resolution (P1)', target: '< 1 hour', measurement: 'Critical priority tickets', consequence: 'Escalation + credit' },
  { metric: 'Ticket Resolution (P2)', target: '< 4 hours', measurement: 'High priority tickets', consequence: 'Credit per breach' },
  { metric: 'Ticket Resolution (P3)', target: '< 8 hours', measurement: 'Standard priority tickets', consequence: 'Monthly credit review' },
  { metric: 'CSAT Score', target: '≥ 95%', measurement: 'Monthly average', consequence: 'Action plan required' },
  { metric: 'First Contact Resolution', target: '≥ 85%', measurement: 'Monthly average', consequence: 'Performance review' },
  { metric: 'Quality Assurance Score', target: '≥ 92%', measurement: 'Per sampled interaction', consequence: 'Coaching plan issued' },
]

const sections = [
  {
    title: '1. Purpose & Scope',
    content: 'This Service Level Agreement ("SLA") defines the service standards, performance targets, measurement methodologies, and remedies that govern the relationship between UpNoun Global Solutions ("UpNoun") and its contracted clients. This SLA forms an integral part of the Master Services Agreement (MSA) and applies to all services outlined therein. In the event of any conflict between this SLA and the MSA, the MSA shall prevail unless expressly stated otherwise.',
  },
  {
    title: '2. Definitions',
    items: [
      '"Availability" means the percentage of time that UpNoun\'s service infrastructure and agent operations are accessible and functioning within specified parameters during any given calendar month.',
      '"Downtime" means any period during which services are unavailable or performing below the specified response time thresholds, excluding scheduled maintenance windows.',
      '"Incident" means any unplanned interruption or reduction in the quality of service that impacts client operations.',
      '"Priority 1 (P1)" means a critical incident that causes complete service outage or prevents core business operations.',
      '"Priority 2 (P2)" means a significant degradation that materially impacts service delivery but does not cause complete outage.',
      '"Priority 3 (P3)" means a minor issue or question that has minimal impact on service delivery.',
      '"Service Credits" means the financial compensation provided to clients when UpNoun fails to meet agreed SLA targets.',
    ],
  },
  {
    title: '3. Availability Commitment',
    content: 'UpNoun commits to maintaining 99.99% service availability on a rolling monthly basis. Availability is measured as: Availability % = ((Total Minutes in Month - Downtime Minutes) / Total Minutes in Month) × 100. Downtime excludes: (i) scheduled maintenance windows communicated with minimum 72 hours notice, (ii) events caused by client-side systems, infrastructure, or third-party providers outside UpNoun\'s control, (iii) force majeure events as defined in the MSA, and (iv) client-requested suspensions of service.',
  },
  {
    title: '4. Performance Measurement & Reporting',
    content: 'UpNoun provides real-time performance visibility through a dedicated client portal accessible 24/7. Monthly SLA reports are delivered by the 5th business day of the following month and include: (i) availability statistics for the reporting period, (ii) response time adherence across all channels, (iii) CSAT and quality score summaries, (iv) incident log with root cause analysis for P1/P2 events, (v) credit calculations if applicable, and (vi) forward-looking improvement initiatives.',
  },
  {
    title: '5. Service Credits & Remedies',
    content: 'When UpNoun fails to meet agreed performance targets, clients are entitled to Service Credits calculated as a percentage of the monthly service fee for the affected service: Availability 99.9–99.99%: 5% credit; 99.0–99.9%: 10% credit; below 99.0%: 25% credit. For response time breaches, credits are calculated per individual breach event. Service Credits are the sole and exclusive remedy for SLA failures unless otherwise agreed in the MSA. Credits must be claimed within 30 days of the applicable monthly report and will be applied to the following invoice.',
  },
  {
    title: '6. Maintenance Windows',
    content: 'UpNoun reserves the right to perform scheduled maintenance during pre-agreed low-traffic windows (typically 02:00–04:00 local time, Sunday). Clients will receive minimum 72 hours advance notice for planned maintenance. Emergency maintenance required to protect system security or prevent imminent failure may be performed with shorter notice. All maintenance windows are tracked and excluded from availability calculations. Clients may request alternative maintenance windows subject to operational feasibility.',
  },
  {
    title: '7. Escalation Procedures',
    content: 'In the event of a service degradation or incident, UpNoun follows a structured escalation path: L1 — Agent Supervisor alerted within 5 minutes; L2 — Operations Manager engaged within 15 minutes for P1 incidents; L3 — VP of Operations and client Account Manager notified within 30 minutes; L4 — C-suite engagement for incidents exceeding 2 hours. Client contacts will receive status updates at 30-minute intervals during active P1 incidents until resolution. A detailed Root Cause Analysis (RCA) will be delivered within 5 business days of resolution.',
  },
  {
    title: '8. Client Obligations',
    content: 'To enable UpNoun to meet its SLA commitments, clients agree to: (i) provide timely responses to requests for information or decisions that impact service delivery, (ii) ensure all required systems, tools, and access credentials are available and maintained, (iii) designate a primary point of contact for operational matters, (iv) provide reasonable advance notice of anticipated volume spikes (minimum 2 weeks for >20% increase), (v) notify UpNoun promptly of any planned changes to client systems that may affect service delivery, and (vi) complete required security training for any UpNoun personnel accessing client systems.',
  },
  {
    title: '9. SLA Review & Amendment',
    content: 'This SLA is reviewed annually or upon material change in service scope. Amendments require written agreement from both parties and become effective at the commencement of the next billing cycle following execution. Either party may request an ad-hoc SLA review with 30 days written notice. Any performance improvement initiatives identified during reviews will be documented with owners, timelines, and success metrics.',
  },
]

export default function SLAAgreement() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>SLA Agreement — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900 to-indigo-950/20" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-6">
              <FileText className="w-7 h-7 text-indigo-400" />
            </div>
            <span className="badge mb-4 inline-flex">Legal</span>
            <h1 className="section-title mb-4">Service Level Agreement</h1>
            <p className="text-slate-400 max-w-xl mx-auto">
              Version 3.2 · Effective January 1, 2025 · Applies to all active service engagements
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max max-w-5xl">

          {/* SLA Metrics Table */}
          <ScrollReveal className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-indigo-400" />
              <h2 className="text-2xl font-heading font-bold text-white">Performance Targets at a Glance</h2>
            </div>
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left px-6 py-4 text-xs text-slate-400 uppercase tracking-wider font-semibold">Metric</th>
                      <th className="text-left px-6 py-4 text-xs text-slate-400 uppercase tracking-wider font-semibold">SLA Target</th>
                      <th className="text-left px-6 py-4 text-xs text-slate-400 uppercase tracking-wider font-semibold hidden md:table-cell">Measurement</th>
                      <th className="text-left px-6 py-4 text-xs text-slate-400 uppercase tracking-wider font-semibold hidden lg:table-cell">Consequence of Breach</th>
                    </tr>
                  </thead>
                  <tbody>
                    {slaMetrics.map((row, i) => (
                      <tr key={row.metric} className={`border-b border-white/5 hover:bg-white/3 transition-colors ${i % 2 === 0 ? '' : 'bg-white/2'}`}>
                        <td className="px-6 py-4 text-slate-300 text-sm font-medium">{row.metric}</td>
                        <td className="px-6 py-4">
                          <span className="text-green-400 font-semibold text-sm font-heading">{row.target}</span>
                        </td>
                        <td className="px-6 py-4 text-slate-400 text-sm hidden md:table-cell">{row.measurement}</td>
                        <td className="px-6 py-4 text-slate-500 text-xs hidden lg:table-cell">{row.consequence}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>

          {/* Sections */}
          <div className="space-y-10">
            {sections.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.04}>
                <div className="border-l-2 border-indigo-500/30 pl-6">
                  <h2 className="text-xl font-heading font-bold text-white mb-4">{s.title}</h2>
                  {s.content && <p className="text-slate-400 leading-relaxed">{s.content}</p>}
                  {s.items && (
                    <ul className="space-y-3">
                      {s.items.map((item, j) => (
                        <li key={j} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Contact */}
          <ScrollReveal className="mt-14">
            <div className="glass-card p-7 border border-indigo-500/20">
              <h3 className="text-white font-heading font-bold text-lg mb-3">SLA Queries & Credit Claims</h3>
              <p className="text-slate-400 text-sm mb-4">For SLA-related inquiries, credit claims, or escalations contact your dedicated Account Manager or:</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-slate-300"><CheckCircle className="w-4 h-4 text-green-400" /> sla@upnoun.com — SLA credits and queries</div>
                <div className="flex items-center gap-2 text-slate-300"><CheckCircle className="w-4 h-4 text-green-400" /> operations@upnoun.com — Operational escalations</div>
                <div className="flex items-center gap-2 text-slate-300"><CheckCircle className="w-4 h-4 text-green-400" /> +1 800 555 0001 — 24/7 Operations Hotline</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
