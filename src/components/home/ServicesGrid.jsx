import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Headphones, Users, MessageSquare, Mail, Server, UserCheck, Database, Bot, Cloud, BarChart3, ArrowRight, PhoneIncoming, PhoneOutgoing } from 'lucide-react'
import ScrollReveal from '../common/ScrollReveal'

const services = [
  { icon: Headphones, title: 'Technical Support', desc: 'L1/L2/L3 IT support with 24/7 coverage and sub-30s response time.', iconColor: 'text-blue-600', iconBg: 'bg-blue-50', path: '/tech-support', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&q=80&auto=format&fit=crop' },
  { icon: Users, title: 'Customer Support', desc: 'Multichannel customer service that delights at every touchpoint.', iconColor: 'text-purple-600', iconBg: 'bg-purple-50', path: '/customer-support', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80&auto=format&fit=crop' },
  { icon: PhoneIncoming, title: 'Inbound Process', desc: 'Expert inbound call handling, IVR management, and escalation routing.', iconColor: 'text-cyan-600', iconBg: 'bg-cyan-50', path: '/bpo-solutions', img: 'https://images.unsplash.com/photo-1553484771-047a44eee27a?w=500&q=80&auto=format&fit=crop' },
  { icon: PhoneOutgoing, title: 'Outbound Process', desc: 'High-performance outbound campaigns with qualified lead generation.', iconColor: 'text-orange-600', iconBg: 'bg-orange-50', path: '/bpo-solutions', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=500&q=80&auto=format&fit=crop' },
  { icon: MessageSquare, title: 'Live Chat Support', desc: 'Real-time chat agents with AI-assist for instant customer resolution.', iconColor: 'text-green-600', iconBg: 'bg-green-50', path: '/customer-support', img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&q=80&auto=format&fit=crop' },
  { icon: Mail, title: 'Email Support', desc: 'Professional email management with 2-hour SLA response guarantee.', iconColor: 'text-sky-600', iconBg: 'bg-sky-50', path: '/customer-support', img: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?w=500&q=80&auto=format&fit=crop' },
  { icon: Bot, title: 'AI Assisted Support', desc: 'Intelligent automation + human oversight for next-gen support delivery.', iconColor: 'text-violet-600', iconBg: 'bg-violet-50', path: '/ai-support', img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80&auto=format&fit=crop' },
  { icon: UserCheck, title: 'Virtual Assistance', desc: 'Skilled virtual assistants for admin, scheduling, and operations.', iconColor: 'text-rose-600', iconBg: 'bg-rose-50', path: '/virtual-assistance', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80&auto=format&fit=crop' },
  { icon: Cloud, title: 'Cloud Support', desc: 'AWS, Azure, GCP cloud management, monitoring, and optimization.', iconColor: 'text-indigo-600', iconBg: 'bg-indigo-50', path: '/cloud-support', img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&q=80&auto=format&fit=crop' },
  { icon: Server, title: 'Remote IT Helpdesk', desc: 'Full-stack remote IT support for networks, software, and hardware.', iconColor: 'text-teal-600', iconBg: 'bg-teal-50', path: '/tech-support', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&q=80&auto=format&fit=crop' },
  { icon: Database, title: 'Data Entry Services', desc: 'Accurate, high-volume data processing with 99.8% accuracy SLA.', iconColor: 'text-amber-600', iconBg: 'bg-amber-50', path: '/bpo-solutions', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80&auto=format&fit=crop' },
  { icon: BarChart3, title: 'CRM Management', desc: 'Salesforce, HubSpot, Zendesk CRM administration and reporting.', iconColor: 'text-pink-600', iconBg: 'bg-pink-50', path: '/bpo-solutions', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80&auto=format&fit=crop' },
]

export default function ServicesGrid() {
  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="container-max px-4 sm:px-6 lg:px-8">

        {/* Header banner image */}
        <ScrollReveal className="mb-16">
          <div className="relative rounded-3xl overflow-hidden h-56 sm:h-72 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80&auto=format&fit=crop"
              alt="Enterprise BPO team"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/85 via-blue-900/60 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-14">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider mb-4 w-fit">
                Our Services
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold leading-tight text-white drop-shadow-lg">
                Everything Your Business
                <br />
                <span className="bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                  Needs to Thrive
                </span>
              </h2>
            </div>
          </div>
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl text-center mx-auto mt-6 leading-relaxed">
            From frontline customer support to deep technical expertise —
            UpNoun delivers enterprise-grade BPO services at any scale.
          </p>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <ScrollReveal key={svc.title} delay={i * 0.04}>
              <Link to={svc.path} className="block group h-full">
                <div className="h-full rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
                  {/* Image */}
                  <div className="relative h-36 overflow-hidden flex-shrink-0">
                    <img
                      src={svc.img}
                      alt={svc.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    {/* Icon badge on image */}
                    <div className={`absolute top-3 left-3 w-9 h-9 rounded-xl ${svc.iconBg} flex items-center justify-center shadow-md`}>
                      <svc.icon className={`w-4 h-4 ${svc.iconColor}`} />
                    </div>
                    {/* Title on image */}
                    <p className="absolute bottom-3 left-3 right-3 text-white font-heading font-bold text-sm leading-tight drop-shadow-lg">
                      {svc.title}
                    </p>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{svc.desc}</p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 group-hover:gap-3 transition-all duration-200">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        {/* View all */}
        <ScrollReveal className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm shadow-lg hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
