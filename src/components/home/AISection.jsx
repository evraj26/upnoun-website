import { motion } from 'framer-motion'
import { Bot, Sparkles, Zap, Brain, TrendingUp, Shield } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'
import { Link } from 'react-router-dom'

const features = [
  { icon: Brain, title: 'Sentiment Analysis', desc: 'Real-time emotional detection guides agent tone and escalation decisions.' },
  { icon: Zap, title: 'Instant Knowledge Base', desc: 'AI surfaces relevant answers in under 0.5s, reducing handle time by 45%.' },
  { icon: TrendingUp, title: 'Predictive Routing', desc: 'ML models route tickets to the best-matched agent with 94% accuracy.' },
  { icon: Shield, title: 'Fraud Detection', desc: 'NLP-powered fraud signals flag suspicious interactions in real time.' },
]

export default function AISection() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <ScrollReveal variant="fadeLeft" className="order-2 lg:order-1">
            <div className="relative">
              {/* Main AI panel */}
              <div className="glass-card p-8 relative overflow-hidden">
                {/* AI image background */}
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80&auto=format&fit=crop"
                    alt="AI Technology"
                    className="w-full h-full object-cover object-center opacity-10"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-indigo-900/30" />

                {/* Animated header */}
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-glow-purple">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold font-heading">UpNoun AI Engine</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-green-400 text-xs">Processing live tickets</span>
                    </div>
                  </div>
                </div>

                {/* Live ticker simulation */}
                <div className="space-y-3 relative z-10">
                  {[
                    { id: '#T-9847', type: 'Billing Dispute', status: 'Resolved', time: '0.4s', color: 'text-green-400' },
                    { id: '#T-9848', type: 'Technical Issue', status: 'Routing...', time: '0.1s', color: 'text-yellow-400' },
                    { id: '#T-9849', type: 'Account Reset', status: 'In Progress', time: '1.2s', color: 'text-blue-400' },
                    { id: '#T-9850', type: 'Product Query', status: 'Resolved', time: '0.3s', color: 'text-green-400' },
                  ].map((ticket, i) => (
                    <motion.div
                      key={ticket.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.2, repeat: Infinity, repeatDelay: 4, repeatType: 'reverse' }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/8"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 font-mono">{ticket.id}</span>
                        <span className="text-sm text-slate-300">{ticket.type}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500">{ticket.time}</span>
                        <span className={`text-xs font-medium ${ticket.color}`}>{ticket.status}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Stats row */}
                <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-4 relative z-10">
                  {[
                    { val: '94%', label: 'AI Accuracy' },
                    { val: '0.3s', label: 'Avg Response' },
                    { val: '12K', label: 'Tickets/hr' },
                  ].map(({ val, label }) => (
                    <div key={label} className="text-center">
                      <p className="text-2xl font-bold gradient-text font-heading">{val}</p>
                      <p className="text-xs text-slate-500">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-5 -right-5 glass-card px-4 py-3 rounded-xl border border-purple-500/30"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-purple-300 font-semibold">AI Powered</span>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <ScrollReveal>
              <span className="badge mb-4 inline-flex">
                <Sparkles className="w-3 h-3" />
                AI Automation
              </span>
              <h2 className="section-title mb-6">
                The Future of Support
                <br />
                <span className="gradient-text">Is Already Here</span>
              </h2>
              <p className="section-subtitle mb-8">
                UpNoun's proprietary AI engine doesn't replace agents — it supercharges them.
                Every interaction is enhanced by real-time intelligence, cutting resolution time by 40%.
              </p>
            </ScrollReveal>

            <div className="grid gap-5">
              {features.map((f, i) => (
                <ScrollReveal key={f.title} delay={i * 0.08} variant="fadeRight">
                  <div className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold font-heading mb-1">{f.title}</h3>
                      <p className="text-slate-400 text-sm">{f.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.4} className="mt-8">
              <Link to="/tech-support" className="btn-primary inline-flex">
                Explore AI Solutions <Sparkles className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
