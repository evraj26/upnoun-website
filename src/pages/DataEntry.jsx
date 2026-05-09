import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Database, CheckCircle, ArrowRight, Zap, Shield, BarChart3, RefreshCw, FileText, Star, Clock, TrendingUp, Users } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { Link } from 'react-router-dom'

const pv = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }, exit: { opacity: 0, y: -20, transition: { duration: 0.3 } } }

const features = [
  { icon: CheckCircle, title: '99.8% Accuracy SLA', desc: 'Every data entry project is subject to double-keying verification and AI-assisted error detection, guaranteeing 99.8% accuracy or we re-do it free.', metrics: ['99.8% accuracy', 'Double-keying', 'Free re-work SLA'] },
  { icon: Zap, title: 'High-Volume Processing', desc: 'Dedicated data teams capable of processing millions of records per month with consistent quality — no ramp-up delays, no quality dip at scale.', metrics: ['Millions/month', 'Consistent quality', 'No ramp delay'] },
  { icon: FileText, title: 'Format Conversion', desc: 'PDF, scanned documents, handwritten forms, images — we extract and convert any source format into clean, structured data in your preferred output.', metrics: ['PDF extraction', 'OCR processing', 'Any format out'] },
  { icon: RefreshCw, title: 'Data Cleansing', desc: 'Deduplication, normalization, standardization, and enrichment services to transform messy legacy data into a reliable, query-ready asset.', metrics: ['Deduplication', 'Normalization', 'Enrichment'] },
  { icon: Shield, title: 'Secure Data Handling', desc: 'ISO 27001-certified data centers, NDA-protected workflows, role-based access controls, and full audit trails for every record processed.', metrics: ['ISO 27001', 'NDA protected', 'Full audit trail'] },
  { icon: BarChart3, title: 'Quality Reporting', desc: 'Daily accuracy reports, error logs, throughput metrics, and trend analysis delivered to your team so you always know exactly where your data stands.', metrics: ['Daily reports', 'Error logs', 'Throughput KPIs'] },
]

const stats = [
  { value: '99.8%', label: 'Data Accuracy', icon: CheckCircle },
  { value: '5M+', label: 'Records/Month Capacity', icon: Database },
  { value: '48hr', label: 'Turnaround Time', icon: Clock },
  { value: '100%', label: 'NDA Protected', icon: Shield },
]

const useCases = [
  'Invoice and purchase order data entry',
  'Medical records digitization and indexing',
  'E-commerce product catalog population',
  'Insurance claims form processing',
  'Survey and questionnaire data capture',
  'Real estate listing and property data',
  'Legal document indexing and extraction',
  'Financial statement digitization',
]

export default function DataEntry() {
  return (
    <motion.div variants={pv} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Data Entry Services — UpNoun Global Solutions</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-amber-600/10 blur-3xl" />
        <div className="container-max relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="badge mb-6 inline-flex">Data Entry Services</span>
              <h1 className="section-title mb-6">
                Accurate Data Entry
                <br /><span className="gradient-text">99.8% SLA Guaranteed</span>
              </h1>
              <p className="section-subtitle mb-8 max-w-lg">
                High-volume, high-accuracy data entry and processing with double-keying verification, ISO 27001-certified security, and 48-hour turnaround.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary inline-flex">
                  Get Free Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="btn-secondary inline-flex">
                  View All Services
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop"
                  alt="Data entry operations"
                  className="w-full h-80 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="text-white font-heading font-bold text-lg">Precision at Scale</p>
                  <p className="text-white/70 text-sm">5M+ records processed monthly</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map(s => (
                <div key={s.label} className="glass-card p-6 text-center">
                  <s.icon className="w-6 h-6 text-amber-400 mx-auto mb-3" />
                  <p className="text-3xl font-heading font-bold text-white mb-1">{s.value}</p>
                  <p className="text-slate-400 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal className="text-center mb-12">
            <h2 className="section-title mb-4">Data Services Built for <span className="gradient-text">Enterprise Scale</span></h2>
            <p className="section-subtitle max-w-2xl mx-auto">From single-form capture to millions of records — accuracy, security, and speed at every volume.</p>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.07}>
                <GlassCard className="h-full" glow>
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 p-0.5 mb-4">
                    <div className="w-full h-full rounded-xl bg-dark-800/80 flex items-center justify-center">
                      <f.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-white font-heading font-bold text-base mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{f.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {f.metrics.map(m => (
                      <span key={m} className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">{m}</span>
                    ))}
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <h2 className="section-title mb-6">Industries & <span className="gradient-text">Use Cases</span></h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">Our data entry teams are trained for specific industries — reducing errors caused by unfamiliar terminology and ensuring consistent output quality.</p>
              <ul className="space-y-3">
                {useCases.map(c => (
                  <li key={c} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop"
                  alt="Data processing"
                  className="w-full h-72 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal>
            <div className="glass-card p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-orange-600/10" />
              <div className="relative z-10">
                <h2 className="text-3xl font-heading font-bold text-white mb-4">Send Us a Sample Dataset</h2>
                <p className="text-slate-400 mb-6 max-w-xl mx-auto">We'll process 500 records for free so you can verify our accuracy before committing. No contract required.</p>
                <Link to="/contact" className="btn-primary inline-flex">
                  Request Free Sample <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  )
}
