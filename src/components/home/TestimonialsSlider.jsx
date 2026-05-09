import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Chief Operations Officer',
    company: 'GlobalTech Inc.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80&auto=format&fit=crop&face',
    rating: 5,
    text: 'UpNoun transformed our entire support operation in under 3 weeks. We went from a 74% CSAT to 97.4% — and our costs dropped by 63%. The AI-assisted agents are a game changer. Genuinely impressed by the team\'s commitment to excellence.',
    result: 'CSAT: 74% → 97.4%',
  },
  {
    name: 'James Rodriguez',
    role: 'VP of Customer Experience',
    company: 'NexaCorp',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&q=80&auto=format&fit=crop',
    rating: 5,
    text: 'We evaluated 12 BPO providers before choosing UpNoun. The decision was obvious — nobody else offered the combination of tech-first approach, global scale, and the consultative engagement model. Six months in, they\'re still exceeding every KPI.',
    result: '40% faster resolution',
  },
  {
    name: 'Aisha Patel',
    role: 'Head of Digital Operations',
    company: 'Vertex Solutions',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80&auto=format&fit=crop',
    rating: 5,
    text: 'The 2-week go-live commitment seemed too good to be true. It wasn\'t. UpNoun had our 200-seat program running with full integrations in 12 days. The real-time analytics dashboard alone was worth the switch.',
    result: 'Live in 12 days',
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    company: 'CloudNine Labs',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80&auto=format&fit=crop',
    rating: 5,
    text: 'Technical support is where UpNoun truly shines. Their L3 engineers are world-class — they resolved in one day what our internal team had been struggling with for weeks. Enterprise-grade quality at a fraction of in-house cost.',
    result: '60% cost savings',
  },
  {
    name: 'Emily Sorensen',
    role: 'Director of Customer Success',
    company: 'FinServe Pro',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80&auto=format&fit=crop',
    rating: 5,
    text: 'In fintech, compliance and accuracy are non-negotiable. UpNoun\'s ISO 27001 and SOC 2 certifications gave us the confidence to move forward. They\'ve maintained 99.99% data accuracy across 2M+ annual transactions.',
    result: '99.99% accuracy',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  )
}

export default function TestimonialsSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const navigate = (dir) => {
    setDirection(dir)
    setCurrent(prev => (prev + dir + testimonials.length) % testimonials.length)
  }

  const t = testimonials[current]

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80&auto=format&fit=crop"
          alt="Office background"
          className="w-full h-full object-cover opacity-5"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 via-indigo-950/20 to-dark-900/80" />
      </div>

      <div className="container-max relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="badge mb-4 inline-flex">Client Stories</span>
          <h2 className="section-title mb-5">
            What Enterprise Leaders
            <br />
            <span className="gradient-text">Say About UpNoun</span>
          </h2>
        </ScrollReveal>

        {/* Main slider */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="glass-card p-8 md:p-12 relative overflow-hidden"
            >
              {/* Quote icon */}
              <Quote className="absolute top-6 right-8 w-20 h-20 text-indigo-500/10" />

              <div className="relative z-10">
                <Stars count={t.rating} />

                <p className="text-slate-200 text-lg md:text-xl leading-relaxed mt-6 mb-8 font-light">
                  "{t.text}"
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-500/40 flex-shrink-0 shadow-lg">
                      <img src={t.photo} alt={t.name} className="w-full h-full object-cover object-top" />
                    </div>
                    <div>
                      <p className="text-white font-heading font-semibold">{t.name}</p>
                      <p className="text-slate-400 text-sm">{t.role} · {t.company}</p>
                    </div>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-green-400/10 border border-green-400/20 text-green-400 text-sm font-medium">
                    {t.result}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2 items-center">
              {testimonials.map((t, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`rounded-full overflow-hidden transition-all duration-300 cursor-pointer flex-shrink-0 ${i === current ? 'w-10 h-10 ring-2 ring-indigo-500 ring-offset-2 ring-offset-dark-900' : 'w-8 h-8 opacity-50 hover:opacity-80'}`}
                  aria-label={`Go to ${t.name}`}
                >
                  <img src={t.photo} alt={t.name} className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/40 transition-all cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate(1)}
                className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/40 transition-all cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
