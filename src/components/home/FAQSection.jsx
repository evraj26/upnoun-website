import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'
import { Link } from 'react-router-dom'

const faqs = [
  {
    q: 'What types of businesses does UpNoun serve?',
    a: 'UpNoun partners with businesses of all sizes — from fast-growing startups to Fortune 500 enterprises. We serve clients across technology, healthcare, e-commerce, finance, logistics, and more. Whether you need a team of 5 or 500, we scale to your exact requirements.',
  },
  {
    q: 'How long does it take to get started?',
    a: 'Most clients are fully operational within 4 weeks. Our structured 9-step onboarding process covers discovery, planning, training, infrastructure setup, and QA testing — all before go-live. For urgent needs, we offer an accelerated 2-week fast-track onboarding.',
  },
  {
    q: 'How do you ensure data security and compliance?',
    a: 'Security is foundational to everything we do. UpNoun is ISO 27001 certified, SOC 2 Type II audited, and fully GDPR and HIPAA compliant. We enforce end-to-end encryption, role-based access controls, VPN-secured networks, and zero-data-retention policies on all sensitive client information.',
  },
  {
    q: 'Can we scale our team up or down on demand?',
    a: 'Absolutely. Elastic scaling is one of our core strengths. You can increase or decrease your team size with as little as 48 hours notice. We maintain a bench of pre-trained agents in every service domain so your ramp-up is instant, not weeks away.',
  },
  {
    q: 'What makes UpNoun different from other BPO providers?',
    a: "Three things: technology, transparency, and talent quality. We embed proprietary AI tools into every agent's workflow for faster, smarter resolution. We provide real-time dashboards so you always know what's happening. And our hiring bar is rigorous — only the top 8% of applicants join UpNoun.",
  },
  {
    q: 'Do you offer multilingual support?',
    a: 'Yes. We provide native-fluency support in 30+ languages including English, Spanish, French, German, Arabic, Mandarin, Hindi, Portuguese, Japanese, and more. Our agents are regionally deployed to ensure cultural accuracy alongside language fluency.',
  },
  {
    q: 'How is pricing structured?',
    a: "UpNoun offers transparent, predictable pricing with no hidden fees. Models include per-agent monthly retainers, hourly consumption billing, and outcome-based pricing for select services. All pricing is quoted after a free discovery call where we understand your specific needs.",
  },
  {
    q: 'What happens if my dedicated agent leaves?',
    a: 'We guarantee business continuity. Every role has a fully trained backup agent, and all client knowledge is documented in our internal knowledge base. If an agent transitions out, replacement and handover happen within 24–48 hours with zero service disruption to your customers.',
  },
]

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false)
  return (
    <ScrollReveal delay={index * 0.05}>
      <div
        className={`border rounded-xl overflow-hidden transition-all duration-300 cursor-pointer bg-white shadow-sm
          ${open ? 'border-blue-300 shadow-blue-100' : 'border-gray-100 hover:border-blue-200 hover:shadow-md'}`}
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
          <h3 className="text-gray-800 font-semibold text-sm sm:text-base leading-snug pr-4">{item.q}</h3>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}
            className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${open ? 'bg-blue-100' : 'bg-gray-100'}`}>
            <ChevronDown className={`w-4 h-4 ${open ? 'text-blue-600' : 'text-gray-500'}`} />
          </motion.div>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <div className="h-px bg-gray-100 mb-4" />
                <p className="text-gray-500 text-sm sm:text-base leading-relaxed">{item.a}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScrollReveal>
  )
}

export default function FAQSection() {
  const half = Math.ceil(faqs.length / 2)
  const left = faqs.slice(0, half)
  const right = faqs.slice(half)

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">

        {/* Banner image */}
        <ScrollReveal className="mb-14">
          <div className="relative rounded-3xl overflow-hidden h-48 shadow-xl">
            <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1400&q=80&auto=format&fit=crop" alt="FAQ support team" className="w-full h-full object-cover object-center" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/85 via-blue-900/60 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-14">
              <span className="inline-flex px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider mb-3 w-fit">FAQ</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-white drop-shadow-lg">
                Frequently Asked{' '}
                <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">Questions</span>
              </h2>
              <p className="text-white/80 text-sm mt-1">Everything you need to know before partnering with UpNoun.</p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-4">
          <div className="space-y-4">{left.map((item, i) => <FAQItem key={item.q} item={item} index={i} />)}</div>
          <div className="space-y-4">{right.map((item, i) => <FAQItem key={item.q} item={item} index={i + half} />)}</div>
        </div>

        {/* Still have questions */}
        <ScrollReveal delay={0.4} className="mt-12">
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=80&auto=format&fit=crop" alt="Support team" className="w-full h-28 object-cover object-top" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/80" />
            <div className="absolute inset-0 flex flex-col sm:flex-row items-center justify-between gap-4 px-8 py-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-heading font-bold text-base">Still have questions?</p>
                  <p className="text-white/70 text-sm">Our team responds within 30 seconds — no bots, no queues.</p>
                </div>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 transition-all shadow-md whitespace-nowrap cursor-pointer">
                Talk to an Expert
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
