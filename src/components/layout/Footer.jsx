import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Youtube, ArrowRight, Globe } from 'lucide-react'
import Logo from '../common/Logo'

const footerLinks = {
  Services: [
    { label: 'Technical Support', path: '/tech-support' },
    { label: 'BPO Solutions', path: '/bpo-solutions' },
    { label: 'Customer Support', path: '/customer-support' },
    { label: 'AI Assisted Support', path: '/ai-support' },
    { label: 'Virtual Assistance', path: '/virtual-assistance' },
    { label: 'Cloud Support', path: '/cloud-support' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Case Studies', path: '/case-studies' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Blog', path: '/blog' },
    { label: 'Careers', path: '/careers' },
    { label: 'Industries', path: '/industries' },
  ],
  Legal: [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Cookie Policy', path: '/cookie-policy' },
    { label: 'SLA Agreement', path: '/sla-agreement' },
    { label: 'GDPR Compliance', path: '/gdpr-compliance' },
  ],
}

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
]

const certifications = ['ISO 27001', 'SOC 2 Type II', 'GDPR', 'HIPAA', 'PCI DSS']

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-dark-800/50 backdrop-blur-sm">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      {/* Newsletter strip */}
      <div className="border-b border-white/10">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-heading font-bold text-white mb-1">Stay Ahead of the Curve</h3>
              <p className="text-slate-400 text-sm">Enterprise insights, BPO trends & tech updates — delivered weekly.</p>
            </div>
            <form className="flex gap-3 w-full lg:w-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your work email"
                className="flex-1 lg:w-72 bg-white/8 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button type="submit" className="btn-primary py-3 px-5 text-sm flex-shrink-0">
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-6">
            <Logo size="md" />
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              World-class BPO and technology support solutions trusted by enterprise clients across 40+ countries.
              Delivering excellence at scale since 2010.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                { icon: Mail, text: 'hello@upnoun.com' },
                { icon: Phone, text: '+1 800 555 0000' },
                { icon: Globe, text: '24/7 Global Support' },
                { icon: MapPin, text: 'Jabalpur, Madhya Pradesh, India' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-7 h-7 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  {text}
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-heading font-semibold mb-5 text-sm uppercase tracking-wider">{title}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-slate-400 hover:text-indigo-400 text-sm transition-colors hover:translate-x-1 inline-flex items-center gap-1 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-slate-500 uppercase tracking-widest mb-4 font-medium">Certifications & Compliance</p>
          <div className="flex flex-wrap gap-3">
            {certifications.map(cert => (
              <span key={cert} className="px-3 py-1.5 text-xs rounded-lg bg-white/5 border border-white/10 text-slate-400 font-medium">
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} UpNoun Global Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            All systems operational · 99.99% Uptime SLA
          </div>
        </div>
      </div>
    </footer>
  )
}
