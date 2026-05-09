import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Cloud, Server, Shield, BarChart3, Zap, Globe, CheckCircle, ArrowRight, Lock, TrendingDown, Clock, Database } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const services = [
  { icon: Cloud, title: 'Multi-Cloud Management', desc: 'Expert management across AWS, Azure, and GCP — provisioning, configuration, cost optimization, and governance across all your cloud environments from a single pane of glass.', sla: '99.99% uptime', color: 'text-sky-400', bg: 'bg-sky-500/20' },
  { icon: Server, title: 'Cloud Migration', desc: 'End-to-end lift-and-shift, re-platforming, and re-architecting migrations. Assessment, planning, execution, and post-migration validation — zero business disruption guaranteed.', sla: 'Zero downtime', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  { icon: Shield, title: 'Cloud Security & Compliance', desc: 'IAM policy management, security group auditing, encryption enforcement, vulnerability scanning, and continuous compliance monitoring for SOC 2, ISO 27001, and HIPAA.', sla: 'Continuous audit', color: 'text-green-400', bg: 'bg-green-500/20' },
  { icon: BarChart3, title: 'FinOps & Cost Optimization', desc: 'Eliminate cloud waste with rightsizing recommendations, reserved instance planning, spot instance strategies, and real-time spend dashboards. Average client saves 35% on cloud bills.', sla: '35% avg savings', color: 'text-amber-400', bg: 'bg-amber-500/20' },
  { icon: Zap, title: '24/7 Cloud NOC', desc: 'Round-the-clock Network Operations Center monitoring all your cloud resources. Proactive alerting, incident response, and remediation — before your business even notices an issue.', sla: '< 5min response', color: 'text-violet-400', bg: 'bg-violet-500/20' },
  { icon: Database, title: 'Database Administration', desc: 'DBA-as-a-service across RDS, Aurora, MongoDB Atlas, DynamoDB, and Snowflake. Performance tuning, backup strategy, disaster recovery, and schema migration handled by certified DBAs.', sla: 'Full lifecycle', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
]

const platforms = [
  { name: 'AWS', desc: 'Full AWS service catalog. 50+ certified AWS professionals.' },
  { name: 'Azure', desc: 'Microsoft Azure specialists for hybrid and enterprise.' },
  { name: 'Google Cloud', desc: 'GCP expertise including BigQuery, GKE, and Vertex AI.' },
  { name: 'Kubernetes', desc: 'Container orchestration, Helm, and service mesh management.' },
  { name: 'Terraform', desc: 'Infrastructure as Code for repeatable cloud deployments.' },
  { name: 'Datadog', desc: 'Observability, APM, and cloud monitoring at scale.' },
]

const stats = [
  { value: '99.99%', label: 'Uptime Delivered', icon: Cloud },
  { value: '35%', label: 'Avg Cost Reduction', icon: TrendingDown },
  { value: '< 5min', label: 'Incident Response', icon: Clock },
  { value: '100%', label: 'Zero-Trust Security', icon: Lock },
]

const certifications = ['AWS Solutions Architect', 'Azure Administrator', 'Google Cloud Professional', 'Kubernetes CKA', 'HashiCorp Terraform', 'CompTIA Cloud+']

export default function CloudSupport() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Cloud Support Services — UpNoun</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-sky-950/20 to-dark-900" />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 rounded-full bg-sky-600/10 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Cloud Support</span>
            <h1 className="section-title mb-6">
              Enterprise Cloud.<br />
              <span className="gradient-text">Expertly Managed.</span>
            </h1>
            <p className="section-subtitle max-w-2xl mx-auto mb-8">
              AWS, Azure, and GCP managed services from certified cloud engineers. 24/7 NOC,
              cost optimization, security compliance, and migration — all under one SLA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex">
                Get Cloud Assessment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex">
                Talk to a Cloud Architect
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.1}>
                <div className="glass-card p-5 text-center border border-sky-500/20">
                  <s.icon className="w-5 h-5 text-sky-400 mx-auto mb-2" />
                  <p className="text-2xl font-heading font-bold gradient-text">{s.value}</p>
                  <p className="text-slate-400 text-xs mt-1">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-14">
            <span className="badge mb-4 inline-flex">Our Cloud Services</span>
            <h2 className="section-title mb-5">Complete Cloud <span className="gradient-text">Managed Services</span></h2>
            <p className="section-subtitle max-w-xl mx-auto">From migration to daily operations — every layer of your cloud infrastructure covered.</p>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.07}>
                <GlassCard className="h-full" glow>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center`}>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                    <span className={`text-xs ${s.color.replace('text-', 'text-')} bg-white/5 border border-white/10 px-2.5 py-1 rounded-full`}>
                      {s.sla}
                    </span>
                  </div>
                  <h3 className="text-white font-heading font-bold mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="section-padding bg-gradient-to-b from-transparent via-sky-950/10 to-transparent">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <ScrollReveal>
              <span className="badge mb-4 inline-flex">Platform Expertise</span>
              <h2 className="section-title mb-6">Certified Across <span className="gradient-text">Every Major Cloud</span></h2>
              <p className="section-subtitle mb-8">Our engineers hold certifications from all major cloud vendors and infrastructure platforms.</p>
              <div className="grid grid-cols-2 gap-4">
                {platforms.map((p, i) => (
                  <div key={p.name} className="glass-card p-4">
                    <p className="text-white font-heading font-bold text-sm mb-1">{p.name}</p>
                    <p className="text-slate-400 text-xs">{p.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fadeRight">
              <GlassCard className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-blue-500/5" />
                <div className="relative z-10">
                  <h3 className="text-white font-heading font-bold text-lg mb-6">Our Certifications</h3>
                  <div className="space-y-3 mb-8">
                    {certifications.map(cert => (
                      <div key={cert} className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span className="text-slate-300 text-sm">{cert}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-5 border-t border-white/10">
                    <p className="text-slate-400 text-sm mb-3">Average client cloud cost reduction</p>
                    <div className="flex items-end gap-3">
                      <p className="text-5xl font-heading font-bold gradient-text">35%</p>
                      <p className="text-slate-400 text-sm pb-2">within 90 days of<br />engagement start</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="glass-card p-10 sm:p-14 text-center relative overflow-hidden border border-sky-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-600/8 to-blue-600/8" />
              <div className="relative z-10">
                <Cloud className="w-12 h-12 text-sky-400 mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3">
                  Free Cloud Cost & Security Audit
                </h2>
                <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                  Our cloud architects will audit your current infrastructure, identify waste, and surface security gaps — completely free, no commitment required.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact" className="btn-primary inline-flex">
                    Claim Free Audit <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/tech-support" className="btn-secondary inline-flex">
                    See All IT Services
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
