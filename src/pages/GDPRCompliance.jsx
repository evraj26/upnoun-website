import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Shield, Lock, Eye, UserCheck, FileText, Globe, CheckCircle, ChevronRight, AlertTriangle } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const rights = [
  { icon: Eye, title: 'Right to Access', desc: 'You have the right to request a copy of all personal data we hold about you. We will respond to verified access requests within 30 days at no charge.' },
  { icon: FileText, title: 'Right to Rectification', desc: 'You may request correction of inaccurate or incomplete personal data we hold about you at any time.' },
  { icon: AlertTriangle, title: 'Right to Erasure', desc: 'You can request deletion of your personal data where it is no longer necessary for the purpose it was collected, subject to legal retention obligations.' },
  { icon: Lock, title: 'Right to Restrict Processing', desc: 'You may request that we restrict how we use your data while a dispute about its accuracy or our lawful basis for processing is being resolved.' },
  { icon: Globe, title: 'Right to Data Portability', desc: 'Where processing is based on consent or contract, you may request your data in a structured, machine-readable format to transfer to another provider.' },
  { icon: UserCheck, title: 'Right to Object', desc: 'You can object to processing based on legitimate interests at any time. We will cease processing unless we can demonstrate compelling legitimate grounds.' },
]

const measures = [
  { title: 'Data Minimisation', desc: 'We collect only the minimum personal data necessary for the specific purpose stated. Regular audits identify and purge data no longer required.' },
  { title: 'Purpose Limitation', desc: 'Personal data is used exclusively for the purpose for which it was collected. Any secondary use requires fresh consent or a new lawful basis.' },
  { title: 'Storage Limitation', desc: 'Documented data retention schedules ensure data is deleted or anonymised after the retention period expires — automatically via our systems.' },
  { title: 'Accuracy', desc: 'We maintain processes to keep personal data accurate and up-to-date, including regular data quality reviews and client-facing correction mechanisms.' },
  { title: 'Integrity & Confidentiality', desc: 'AES-256 encryption at rest and in transit, role-based access controls, zero-trust architecture, and comprehensive audit trails for all data access.' },
  { title: 'Accountability', desc: 'A dedicated Data Protection Officer (DPO) oversees all compliance activities. We maintain Records of Processing Activities (ROPA) as required by GDPR Article 30.' },
]

const transfers = [
  'All cross-border data transfers comply with GDPR Chapter V requirements',
  'EU Standard Contractual Clauses (SCCs) used for transfers to non-adequate countries',
  'Data Processing Agreements (DPAs) executed with all sub-processors',
  'Transfer Impact Assessments conducted for high-risk destinations',
  'UK GDPR and EU GDPR compliance maintained in parallel post-Brexit',
  'Binding Corporate Rules (BCRs) applied for intra-group transfers',
]

const sections = [
  {
    title: '1. Our Role Under GDPR',
    content: 'UpNoun Global Solutions acts as both a Data Controller and a Data Processor depending on the context. As a Data Controller, we determine the purposes and means of processing personal data related to our own operations, website visitors, and marketing activities. As a Data Processor, we process personal data on behalf of our clients (Data Controllers) strictly according to their documented instructions and our Data Processing Agreements (DPAs).',
  },
  {
    title: '2. Lawful Bases for Processing',
    content: 'We rely on the following lawful bases under GDPR Article 6: (i) Contractual necessity — processing required to perform services contracted by our clients; (ii) Legitimate interests — analytics, security monitoring, and fraud prevention where interests are not overridden by individual rights; (iii) Consent — for marketing communications and non-essential cookies, where we obtain explicit, granular consent; and (iv) Legal obligation — processing required to comply with applicable laws and regulations.',
  },
  {
    title: '3. Data We Process',
    content: 'Depending on the services provided, we may process: (i) Contact data — names, email addresses, phone numbers, job titles; (ii) Identity data — government-issued IDs where required for compliance; (iii) Financial data — billing information processed through PCI DSS compliant payment processors; (iv) Technical data — IP addresses, browser information, usage logs; (v) Communications data — recorded calls, chat transcripts, and emails as required for service delivery and quality assurance; and (vi) Special category data — only where explicitly required, with additional safeguards applied.',
  },
  {
    title: '4. Data Breach Response',
    content: 'UpNoun maintains a documented Data Breach Response Plan. In the event of a personal data breach: we will contain and assess the breach within 24 hours; notify the relevant Supervisory Authority within 72 hours where required; notify affected individuals without undue delay where the breach poses a high risk to their rights and freedoms; and provide our clients with all information necessary to fulfil their own notification obligations. A post-incident review is conducted for all significant breaches to prevent recurrence.',
  },
  {
    title: '5. Sub-Processors',
    content: 'We engage third-party sub-processors to assist in delivering our services. All sub-processors are bound by Data Processing Agreements that impose obligations equivalent to those in our client DPAs. We maintain a current list of sub-processors available to clients upon request. Clients will receive minimum 30 days notice of any new sub-processor appointment, during which they may raise reasonable objections. Our current sub-processors include cloud infrastructure providers (AWS, Azure), communication platforms (Twilio), and CRM tools (Salesforce, HubSpot) — all operating under appropriate GDPR safeguards.',
  },
  {
    title: '6. Data Retention',
    content: 'Personal data is retained only as long as necessary for the purpose for which it was collected, taking into account legal, regulatory, and contractual requirements. Interaction recordings are retained for a maximum of 12 months unless otherwise required by client contract or law. Contact data for non-clients is deleted after 24 months of inactivity. Upon contract termination, client data is returned or securely destroyed within 60 days per our standard terms, or per a specific timeline agreed in the MSA.',
  },
]

export default function GDPRCompliance() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>GDPR Compliance — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-900 to-green-950/15" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <div className="w-14 h-14 rounded-2xl bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-7 h-7 text-green-400" />
            </div>
            <span className="badge mb-4 inline-flex">Legal & Compliance</span>
            <h1 className="section-title mb-4">GDPR Compliance</h1>
            <p className="text-slate-400 max-w-xl mx-auto">
              Our commitment to the EU General Data Protection Regulation and UK GDPR.
              Last reviewed: January 1, 2025.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max max-w-5xl">

          {/* Compliance badges */}
          <ScrollReveal className="mb-14">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'EU GDPR Article 6 Compliant', icon: CheckCircle },
                { label: 'DPO Appointed & Registered', icon: UserCheck },
                { label: 'ROPA Maintained', icon: FileText },
              ].map(({ label, icon: Icon }) => (
                <div key={label} className="glass-card p-5 flex items-center gap-3 border border-green-500/20">
                  <Icon className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-slate-300 text-sm font-medium">{label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Your Rights */}
          <ScrollReveal className="mb-14">
            <h2 className="text-2xl font-heading font-bold text-white mb-8">Your Rights Under GDPR</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rights.map((r, i) => (
                <ScrollReveal key={r.title} delay={i * 0.07}>
                  <div className="glass-card p-5 h-full border border-green-500/10">
                    <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center mb-3">
                      <r.icon className="w-5 h-5 text-green-400" />
                    </div>
                    <h3 className="text-white font-heading font-bold text-sm mb-2">{r.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{r.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* Technical measures */}
          <ScrollReveal className="mb-14">
            <h2 className="text-2xl font-heading font-bold text-white mb-8">Our Technical & Organisational Measures</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {measures.map((m, i) => (
                <div key={m.title} className="glass-card p-5 border border-white/8">
                  <h3 className="text-white font-heading font-semibold text-sm mb-2">{m.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* International transfers */}
          <ScrollReveal className="mb-14">
            <div className="glass-card p-7 border border-indigo-500/20">
              <h2 className="text-xl font-heading font-bold text-white mb-5">International Data Transfers</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {transfers.map((t, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-400 text-sm">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Sections */}
          <div className="space-y-10">
            {sections.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.04}>
                <div className="border-l-2 border-green-500/30 pl-6">
                  <h2 className="text-xl font-heading font-bold text-white mb-3">{s.title}</h2>
                  <p className="text-slate-400 leading-relaxed">{s.content}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* DPO Contact */}
          <ScrollReveal className="mt-14">
            <div className="glass-card p-7 border border-green-500/20">
              <h3 className="text-white font-heading font-bold text-lg mb-3">Contact Our Data Protection Officer</h3>
              <p className="text-slate-400 text-sm mb-5">To exercise any of your GDPR rights, submit a data request, or raise a concern, contact our DPO directly:</p>
              <div className="space-y-2.5 text-sm mb-6">
                <div className="flex items-center gap-2 text-slate-300"><ChevronRight className="w-4 h-4 text-green-400" /> dpo@upnoun.com</div>
                <div className="flex items-center gap-2 text-slate-300"><ChevronRight className="w-4 h-4 text-green-400" /> Data Protection Officer, UpNoun Global Solutions, 350 Fifth Avenue, New York, NY 10118, USA</div>
                <div className="flex items-center gap-2 text-slate-300"><ChevronRight className="w-4 h-4 text-green-400" /> Response commitment: 5 business days for all data rights requests</div>
              </div>
              <p className="text-slate-500 text-xs">You also have the right to lodge a complaint with your local Data Protection Supervisory Authority if you believe your rights have been infringed. In the EU, this is the relevant national DPA. In the UK, this is the Information Commissioner's Office (ICO) at ico.org.uk.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
