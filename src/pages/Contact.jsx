import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Mail, Phone, MapPin, MessageSquare, Clock, Send, CheckCircle, Globe } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import toast from 'react-hot-toast'
import { supabase } from '../lib/supabase'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const offices = [
  { city: 'Jabalpur', country: 'Madhya Pradesh, India', address: 'Your Address Here, Jabalpur, MP 482001', phone: '+91 XXXXX XXXXX', type: 'Head Office' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.from('contacts').insert([{ ...form, status: 'new' }])
    if (error) {
      // fallback to localStorage
      const saved = JSON.parse(localStorage.getItem('upnoun_contacts') || '[]')
      saved.push({ id: Date.now(), ...form, createdAt: new Date().toISOString(), status: 'new' })
      localStorage.setItem('upnoun_contacts', JSON.stringify(saved))
    }
    setSubmitted(true)
    setLoading(false)
    toast.success("Message sent! We'll respond within 2 hours.")
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Contact — UpNoun Global Solutions</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Get In Touch</span>
            <h1 className="section-title mb-6">
              Let's Build Something
              <br />
              <span className="gradient-text">Extraordinary</span>
            </h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              Our enterprise team is standing by. Share your needs and receive a custom proposal within 24 hours.
            </p>
          </ScrollReveal>

          {/* Quick contact badges */}
          <ScrollReveal delay={0.2} className="flex flex-wrap gap-3 justify-center mt-8">
            {[
              { icon: Clock, text: '< 2hr response' },
              { icon: CheckCircle, text: 'Free consultation' },
              { icon: Globe, text: '24/7 available' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm text-slate-400">
                <Icon className="w-4 h-4 text-indigo-400" />
                {text}
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-5">
              <ScrollReveal>
                <GlassCard>
                  <h3 className="text-white font-heading font-bold mb-5">Direct Contact</h3>
                  <div className="space-y-4">
                    {[
                      { icon: Mail, label: 'Email', value: 'enterprise@upnoun.com', href: 'mailto:enterprise@upnoun.com' },
                      { icon: Phone, label: 'Phone (24/7)', value: '+1 800 555 0000', href: 'tel:+18005550000' },
                      { icon: MessageSquare, label: 'WhatsApp', value: '+1 800 555 0001', href: '#' },
                      { icon: Globe, label: 'Portal', value: 'support.upnoun.com', href: '#' },
                    ].map(({ icon: Icon, label, value, href }) => (
                      <a key={label} href={href} className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-500/30 transition-colors">
                          <Icon className="w-4 h-4 text-indigo-400" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">{label}</p>
                          <p className="text-slate-300 text-sm group-hover:text-indigo-300 transition-colors">{value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </GlassCard>
              </ScrollReveal>

              {/* Response time SLA */}
              <ScrollReveal delay={0.1}>
                <GlassCard>
                  <h3 className="text-white font-heading font-bold mb-4">Response SLA</h3>
                  {[
                    { type: 'Enterprise Inquiry', time: '< 2 hours', color: 'text-green-400' },
                    { type: 'Technical Support', time: '< 30 seconds', color: 'text-green-400' },
                    { type: 'Partnership', time: '< 4 hours', color: 'text-yellow-400' },
                    { type: 'General', time: '< 24 hours', color: 'text-slate-400' },
                  ].map(({ type, time, color }) => (
                    <div key={type} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-slate-400 text-sm">{type}</span>
                      <span className={`text-sm font-medium ${color}`}>{time}</span>
                    </div>
                  ))}
                </GlassCard>
              </ScrollReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal variant="fadeRight">
                <GlassCard>
                  {submitted ? (
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-12 text-center">
                      <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-400" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-white mb-3">Message Received!</h3>
                      <p className="text-slate-400">Our enterprise team will contact you within 2 hours. Check your inbox for a confirmation email.</p>
                    </motion.div>
                  ) : (
                    <>
                      <h3 className="text-white font-heading font-bold text-xl mb-6">Send Us a Message</h3>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="c-name">Full Name *</label>
                            <input id="c-name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                              placeholder="John Smith"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
                          </div>
                          <div>
                            <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="c-email">Work Email *</label>
                            <input id="c-email" type="text" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                              placeholder="john@company.com"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="c-company">Company</label>
                            <input id="c-company" value={form.company} onChange={e => setForm({...form, company: e.target.value})}
                              placeholder="Your Company"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
                          </div>
                          <div>
                            <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="c-phone">Phone</label>
                            <input id="c-phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                              placeholder="+1 555 000 0000"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="c-service">Service of Interest</label>
                          <select id="c-service" value={form.service} onChange={e => setForm({...form, service: e.target.value})}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer">
                            <option value="" className="bg-dark-800">Select a service</option>
                            <option className="bg-dark-800">Technical Support</option>
                            <option className="bg-dark-800">BPO Solutions</option>
                            <option className="bg-dark-800">Customer Support</option>
                            <option className="bg-dark-800">AI Assisted Support</option>
                            <option className="bg-dark-800">Virtual Assistance</option>
                            <option className="bg-dark-800">Partnership</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="c-message">Message *</label>
                          <textarea id="c-message" rows={5} required value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                            placeholder="Tell us about your project, challenges, or requirements..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none" />
                        </div>
                        <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                          {loading ? 'Sending...' : <><Send className="w-4 h-4" /> Send Message</>}
                        </button>
                      </form>
                    </>
                  )}
                </GlassCard>
              </ScrollReveal>
            </div>
          </div>

          {/* Office */}
          <div className="mt-16 pb-8">
            <h2 className="text-2xl font-heading font-bold text-white mb-8">Our Office</h2>
            <div className="flex justify-center">
              <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-2xl p-6">
                <span className="inline-flex px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-xs font-semibold mb-4">
                  {offices[0].type}
                </span>
                <h3 className="text-white font-heading font-bold text-xl mb-1">{offices[0].city}</h3>
                <p className="text-indigo-400 text-xs mb-5">{offices[0].country}</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-sm text-slate-400">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-400" />
                    <span>{offices[0].address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <Phone className="w-4 h-4 flex-shrink-0 text-indigo-400" />
                    <span>{offices[0].phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
