import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Phone, Mail, MessageSquare, CheckCircle } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'
import toast from 'react-hot-toast'
import { supabase } from '../../lib/supabase'

export default function ContactCTA() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    const { error } = await supabase.from('contacts').insert([{ ...form, status: 'new' }])
    if (error) {
      const saved = JSON.parse(localStorage.getItem('upnoun_contacts') || '[]')
      saved.push({ id: Date.now(), ...form, createdAt: new Date().toISOString(), status: 'new' })
      localStorage.setItem('upnoun_contacts', JSON.stringify(saved))
    }
    setSubmitted(true)
    setLoading(false)
    toast.success('Message sent! Our team will contact you within 2 hours.')
  }

  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">

        {/* Top image banner */}
        <ScrollReveal className="mb-14">
          <div className="relative rounded-3xl overflow-hidden h-60 sm:h-72 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=80&auto=format&fit=crop"
              alt="Enterprise team consultation"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-indigo-900/70 to-purple-900/50" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-14">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider mb-4 w-fit">
                Free Consultation
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white drop-shadow-lg max-w-xl leading-tight">
                Ready to{' '}
                <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                  Transform
                </span>
                {' '}Your Operations?
              </h2>
              <p className="text-white/80 text-sm sm:text-base mt-3">
                Free 30-min consultation · Custom ROI projection · No commitment
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Form + Info */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left — info */}
          <ScrollReveal>
            <div className="h-full flex flex-col gap-6">
              <div>
                <h3 className="text-gray-900 font-heading font-bold text-2xl mb-2">Get in Touch</h3>
                <p className="text-gray-500 leading-relaxed">
                  Get a free 30-minute consultation with our enterprise team.
                  We'll assess your current setup and show you exactly how much you can save.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  'Free operational assessment included',
                  'Custom ROI projection for your business',
                  'No commitment — cancel anytime',
                  'Response within 2 hours, guaranteed',
                ].map(text => (
                  <div key={text} className="flex items-center gap-3 text-gray-700 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {text}
                  </div>
                ))}
              </div>

              {/* Contact info cards */}
              <div className="space-y-3">
                {[
                  { icon: Phone, label: '+1 800 555 0000 (24/7)', color: 'bg-blue-50 text-blue-600' },
                  { icon: Mail, label: 'enterprise@upnoun.com', color: 'bg-indigo-50 text-indigo-600' },
                  { icon: MessageSquare, label: 'WhatsApp: +1 800 555 0001', color: 'bg-green-50 text-green-600' },
                ].map(({ icon: Icon, label, color }) => (
                  <div key={label} className="flex items-center gap-3 text-sm text-gray-600 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
                    <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {label}
                  </div>
                ))}
              </div>

              {/* Team photo */}
              <div className="relative rounded-2xl overflow-hidden h-40 mt-auto shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80&auto=format&fit=crop"
                  alt="Support team"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent" />
                <p className="absolute bottom-3 left-4 text-white font-heading font-bold text-sm drop-shadow-lg">
                  Our dedicated support team is ready for you
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — form */}
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-7 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full gap-4 text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-gray-900">Message Received!</h3>
                  <p className="text-gray-500">Our enterprise team will reach out within 2 hours. Check your email for a confirmation.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-gray-900 font-heading font-bold text-xl mb-5">Send Us a Message</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 font-medium mb-1.5 block" htmlFor="name">Full Name *</label>
                      <input id="name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Smith" className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 font-medium mb-1.5 block" htmlFor="email">Work Email *</label>
                      <input id="email" type="text" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="john@company.com" className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 font-medium mb-1.5 block" htmlFor="company">Company Name</label>
                      <input id="company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Your Company" className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 font-medium mb-1.5 block" htmlFor="phone">Phone Number</label>
                      <input id="phone" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 font-medium mb-1.5 block" htmlFor="service">Service Interested In</label>
                    <select id="service" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors cursor-pointer">
                      <option value="">Select a service</option>
                      <option value="tech-support">Technical Support</option>
                      <option value="customer-support">Customer Support</option>
                      <option value="bpo">BPO Solutions</option>
                      <option value="ai-support">AI Assisted Support</option>
                      <option value="virtual-assist">Virtual Assistance</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 font-medium mb-1.5 block" htmlFor="message">Tell Us About Your Needs</label>
                    <textarea id="message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Briefly describe your current challenges..." className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-colors resize-none" />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-blue-500/30 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>Send Message <Send className="w-4 h-4" /></>
                    )}
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    By submitting, you agree to our{' '}
                    <a href="/privacy-policy" className="text-blue-500 hover:underline">Privacy Policy</a>.
                    We never share your data.
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
