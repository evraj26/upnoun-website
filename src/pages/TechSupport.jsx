import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Server, Shield, Cloud, Monitor, Wifi, HardDrive, Clock, CheckCircle, Zap, ArrowRight } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const services = [
  { icon: Monitor, title: 'L1 Help Desk', desc: 'Password resets, account access, software installation, and basic troubleshooting — resolved in minutes.', sla: '< 30s response' },
  { icon: Server, title: 'L2 Technical Support', desc: 'Advanced diagnostics, system configuration, network troubleshooting, and escalated incidents.', sla: '< 4hr resolution' },
  { icon: Shield, title: 'L3 Engineering Support', desc: 'Deep-dive infrastructure, code-level debugging, architecture review, and critical incident response.', sla: '< 8hr resolution' },
  { icon: Cloud, title: 'Cloud Infrastructure', desc: 'AWS, Azure, GCP management — provisioning, optimization, cost reduction, and security patching.', sla: '99.99% uptime' },
  { icon: Wifi, title: 'Network Operations', desc: 'NOC services, network monitoring, BGP/OSPF routing, firewall management, and incident response.', sla: '24/7 monitoring' },
  { icon: HardDrive, title: 'Endpoint Management', desc: 'MDM, patching, device lifecycle, and endpoint security management across all platforms.', sla: '100% coverage' },
]

const tools = ['ServiceNow', 'Jira', 'Zendesk', 'Freshdesk', 'AWS', 'Azure', 'GCP', 'Salesforce', 'HubSpot', 'Ansible', 'Terraform', 'Kubernetes']

export default function TechSupport() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Technical Support — UpNoun</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Technical Support</span>
            <h1 className="section-title mb-6">Enterprise IT Support<br /><span className="gradient-text">At Every Level</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">L1 to L3 technical support with 24/7 coverage, sub-30 second response, and 99.99% uptime SLA.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.08}>
                <GlassCard className="h-full" glow>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-indigo-400" />
                    </div>
                    <span className="text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-2 py-0.5 rounded-full">{s.sla}</span>
                  </div>
                  <h3 className="text-white font-heading font-bold mb-2">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-16">
            <GlassCard>
              <h3 className="text-white font-heading font-bold text-xl mb-6">Platforms & Technologies We Support</h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span key={tool} className="px-4 py-2 rounded-xl bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-sm font-medium">{tool}</span>
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal className="mt-10">
            <div className="glass-card p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/10 to-purple-600/10" />
              <div className="relative z-10">
                <Zap className="w-10 h-10 text-indigo-400 mx-auto mb-4" />
                <h2 className="text-2xl font-heading font-bold text-white mb-3">Ready to Upgrade Your IT Support?</h2>
                <p className="text-slate-400 mb-6">Start with a free tech support assessment. Our engineers will audit your current setup and build a custom support model.</p>
                <Link to="/contact" className="btn-primary inline-flex">Get Free Assessment <ArrowRight className="w-4 h-4" /></Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
