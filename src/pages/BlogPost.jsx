import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Tag } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

export const blogPosts = [
  {
    slug: 'ai-redefining-bpo-2025',
    title: 'How AI is Redefining BPO in 2025',
    category: 'AI & Technology',
    author: 'Priya Sharma',
    date: 'May 2, 2025',
    readTime: '6 min',
    emoji: '🤖',
    excerpt: 'The integration of large language models into contact center operations is no longer experimental. We explore real-world deployments and ROI data.',
    content: [
      { type: 'lead', text: 'Artificial intelligence has moved from pilot projects to production deployments across the BPO industry. In 2025, the question is no longer "should we use AI?" but "how fast can we scale it?"' },
      { type: 'h2', text: 'From Chatbots to Intelligent Agents' },
      { type: 'p', text: 'Early AI in BPO meant simple rule-based chatbots that frustrated customers. Today, large language models (LLMs) power intelligent agents capable of handling Tier 1 and Tier 2 queries with human-level accuracy — and doing it at 1/10th the cost.' },
      { type: 'p', text: 'UpNoun\'s AI-assisted support model combines LLM reasoning with human oversight. When an AI agent handles a query, a human supervisor monitors in real-time, ready to intervene. This hybrid approach has produced CSAT scores above 95% across our deployments.' },
      { type: 'h2', text: 'Real-World ROI Numbers' },
      { type: 'stats', items: [{ metric: '63%', label: 'Average cost reduction' }, { metric: '40%', label: 'Faster resolution time' }, { metric: '95%+', label: 'CSAT maintained' }, { metric: '3x', label: 'Agent productivity gain' }] },
      { type: 'h2', text: 'The Human-AI Collaboration Model' },
      { type: 'p', text: 'The most successful deployments we\'ve seen aren\'t fully automated — they\'re collaborative. AI handles the high-volume, repetitive queries. Human agents focus on complex, emotionally sensitive, or high-value interactions. This division produces better outcomes than either approach alone.' },
      { type: 'p', text: 'Training is also transforming. New agents at UpNoun are onboarded with AI co-pilots that suggest responses, flag policy violations, and provide real-time coaching. Ramp time has dropped from 3 weeks to 5 days.' },
      { type: 'h2', text: 'What to Watch in H2 2025' },
      { type: 'list', items: ['Voice AI reaching parity with human agents on standard queries', 'Multimodal support (screen share + voice + text simultaneously)', 'Predictive issue resolution — fixing problems before customers call', 'Real-time translation eliminating language barriers completely'] },
      { type: 'cta', text: 'Ready to explore AI-assisted support for your operation?' },
    ],
  },
  {
    slug: 'true-cost-inhouse-vs-outsourcing',
    title: 'The True Cost of In-House Support vs. Outsourcing',
    category: 'Business Strategy',
    author: 'Marcus Webb',
    date: 'Apr 28, 2025',
    readTime: '8 min',
    emoji: '💡',
    excerpt: 'A data-driven breakdown of what enterprise support really costs — and why the math almost always favors a hybrid outsourcing model.',
    content: [
      { type: 'lead', text: 'Most finance teams underestimate the true cost of an in-house support operation by 40–60%. When you factor in fully-loaded agent costs, management overhead, technology, and compliance, outsourcing\'s value proposition becomes undeniable.' },
      { type: 'h2', text: 'The Hidden Costs of In-House Support' },
      { type: 'p', text: 'A support agent\'s salary is just the beginning. Add benefits (25–30%), management layers (15–20%), HR and recruiting (10%), training (8%), technology stack (12%), real estate and facilities (18%), and quality assurance (8%) — and the true cost per agent is typically 2.2x their base salary.' },
      { type: 'stats', items: [{ metric: '2.2x', label: 'True agent cost multiplier' }, { metric: '63%', label: 'Average outsourcing savings' }, { metric: '90 days', label: 'Typical break-even point' }, { metric: '40%', label: 'Companies underestimate costs' }] },
      { type: 'h2', text: 'The Outsourcing Math' },
      { type: 'p', text: 'A fully-loaded in-house agent in the US costs $65,000–$85,000 annually. The same tier of support from a premium BPO provider like UpNoun typically runs $18,000–$28,000 per agent-year — including all management, QA, technology, and compliance costs.' },
      { type: 'h2', text: 'The Hybrid Model: Best of Both Worlds' },
      { type: 'p', text: 'We don\'t recommend full outsourcing for most enterprises. The optimal model keeps your top 10–15% of complex, high-value support in-house while outsourcing the high-volume, process-driven work. This maximizes cost efficiency while protecting your most sensitive customer relationships.' },
      { type: 'list', items: ['In-house: Enterprise accounts, executive escalations, product feedback loops', 'Outsourced: Tier 1 support, outbound, data processing, 24/7 overflow', 'Hybrid tech: Shared CRM, unified quality metrics, joint agent training'] },
      { type: 'cta', text: 'Get a free cost comparison analysis for your support operation.' },
    ],
  },
  {
    slug: 'csat-95-playbook',
    title: 'CSAT to 95%+: A Playbook for Enterprise Support Teams',
    category: 'Customer Experience',
    author: 'Alexander Reid',
    date: 'Apr 15, 2025',
    readTime: '10 min',
    emoji: '📊',
    excerpt: 'We analyzed 200+ enterprise support programs and distilled the 7 practices that consistently produce top-quartile CSAT scores.',
    content: [
      { type: 'lead', text: 'After analyzing 200+ enterprise support programs across 8 industries, 7 practices show up consistently in organizations that achieve and sustain 95%+ CSAT scores. Here they are — no filler, just the data.' },
      { type: 'h2', text: '1. First-Contact Resolution Above Everything' },
      { type: 'p', text: 'FCR is the single strongest predictor of CSAT. Every percentage point increase in FCR produces approximately 1.2 points of CSAT improvement. Top performers achieve 85–92% FCR through better agent training, empowerment, and knowledge management.' },
      { type: 'h2', text: '2. Proactive Communication Before Customers Ask' },
      { type: 'p', text: 'Top-quartile programs don\'t wait for customers to call about known issues. Automated proactive outreach — "We\'re aware of X, here\'s what we\'re doing" — reduces inbound volume 30–40% during incidents and dramatically improves perception.' },
      { type: 'stats', items: [{ metric: '92%', label: 'Avg FCR in top programs' }, { metric: '30%', label: 'Inbound reduction from proactive comms' }, { metric: '47s', label: 'Avg handle time in top programs' }, { metric: '8.2', label: 'Avg QA score (out of 10)' }] },
      { type: 'h2', text: '3–7. The Remaining Five Practices' },
      { type: 'list', items: ['3. Real-time QA monitoring with immediate coaching (not weekly reviews)', '4. Empowerment policies — agents authorized to resolve without escalation', '5. Omnichannel consistency — same experience across voice, chat, email', '6. Post-interaction surveys within 2 hours of resolution', '7. Closing the loop — using CSAT data to fix root causes, not just scores'] },
      { type: 'cta', text: 'Want a CSAT audit of your current support program?' },
    ],
  },
  {
    slug: 'building-24-7-support',
    title: 'Building a 24/7 Support Operation Without Burning Out Your Team',
    category: 'Operations',
    author: 'Sophia Chen',
    date: 'Apr 5, 2025',
    readTime: '5 min',
    emoji: '⚡',
    excerpt: 'Follow-the-sun models, agent wellness programs, and smart scheduling — the frameworks that make round-the-clock support sustainable.',
    content: [
      { type: 'lead', text: '24/7 support is a competitive necessity. But building it without destroying your team requires a deliberate architecture — not just extending hours.' },
      { type: 'h2', text: 'The Follow-the-Sun Model' },
      { type: 'p', text: 'The most sustainable 24/7 model distributes work across time zones so each team works a normal daytime shift. UpNoun\'s global delivery model spans India (IST), Philippines (PHT), and UK/US (GMT/EST), covering all hours without any team working nights.' },
      { type: 'stats', items: [{ metric: '3', label: 'Time zones for full coverage' }, { metric: '0', label: 'Overnight shifts required' }, { metric: '95%', label: 'Agent satisfaction score' }, { metric: '12%', label: 'Lower attrition vs industry' }] },
      { type: 'h2', text: 'Agent Wellness That Actually Works' },
      { type: 'list', items: ['Strict 45-minute max focus blocks with mandatory 10-minute breaks', 'Rotating call/chat/email queues to prevent repetitive strain', 'Weekly 1:1s focused on wellbeing, not just metrics', 'Transparent career pathing — 60% of our managers promoted from agent tier', 'Mental health resources and EAP access for all agents'] },
      { type: 'cta', text: 'Learn how UpNoun can build your 24/7 support model.' },
    ],
  },
  {
    slug: 'gdpr-hipaa-soc2-compliance-bpo',
    title: 'GDPR, HIPAA, and SOC 2: Compliance in BPO Partnerships',
    category: 'Compliance',
    author: 'Priya Sharma',
    date: 'Mar 22, 2025',
    readTime: '7 min',
    emoji: '🔒',
    excerpt: 'What enterprise clients need to know before outsourcing regulated processes — and how to audit a BPO partner\'s compliance posture.',
    content: [
      { type: 'lead', text: 'Outsourcing regulated processes introduces compliance risk that many enterprise teams don\'t fully understand until an audit. Here\'s a practical guide to evaluating a BPO partner\'s compliance posture.' },
      { type: 'h2', text: 'The Non-Negotiable Certifications' },
      { type: 'p', text: 'Any BPO handling sensitive data should hold current ISO 27001 and SOC 2 Type II certifications. Note "Type II" specifically — Type I is a point-in-time assessment, while Type II covers a 6–12 month period and is significantly more rigorous.' },
      { type: 'stats', items: [{ metric: 'ISO 27001', label: 'Information security standard' }, { metric: 'SOC 2 Type II', label: '6-month operational audit' }, { metric: 'GDPR', label: 'EU data protection' }, { metric: 'HIPAA', label: 'Healthcare data standard' }] },
      { type: 'h2', text: 'Questions to Ask Any BPO Partner' },
      { type: 'list', items: ['Can you provide your current SOC 2 Type II report?', 'What is your data breach notification SLA?', 'How are sub-processors managed and audited?', 'What access controls prevent agent data exfiltration?', 'How do you handle cross-border data transfers under GDPR Chapter V?', 'What is your data retention and deletion policy?'] },
      { type: 'cta', text: 'Review UpNoun\'s compliance documentation and certifications.' },
    ],
  },
  {
    slug: 'scaling-bpo-50-to-500',
    title: 'From 50 to 500: Scaling a BPO Program at Speed',
    category: 'Operations',
    author: 'Marcus Webb',
    date: 'Mar 10, 2025',
    readTime: '6 min',
    emoji: '🚀',
    excerpt: 'The operational blueprint we\'ve used to rapidly scale programs without compromising quality — pulled from 100+ enterprise deployments.',
    content: [
      { type: 'lead', text: 'Scaling a BPO program 10x without degrading quality is an operational discipline. Here\'s the blueprint we\'ve refined across 100+ enterprise scaling events.' },
      { type: 'h2', text: 'The 3 Levers of Rapid Scale' },
      { type: 'p', text: 'Every successful rapid scale relies on three pre-built levers: a deep talent bench, a compressed training curriculum, and infrastructure that provisions in hours not weeks.' },
      { type: 'stats', items: [{ metric: '48hrs', label: 'Max time to deploy 100 agents' }, { metric: '5 days', label: 'AI-assisted agent ramp time' }, { metric: '99.2%', label: 'Quality maintained during peak' }, { metric: '100+', label: 'Enterprise scaling events' }] },
      { type: 'h2', text: 'The Pre-Scale Checklist' },
      { type: 'list', items: ['Pre-qualified talent bench (maintain 3x headcount in pipeline)', 'Modular training: core 2-day track + product-specific 3-day track', 'Infrastructure-as-code for instant seat provisioning', 'Shadow QA program — new agents shadowed for first 500 contacts', 'Parallel quality monitoring during ramp (not sampling — full coverage)', 'Daily war-room standups during scale period'] },
      { type: 'h2', text: 'What Usually Goes Wrong (And How to Prevent It)' },
      { type: 'p', text: 'The most common failure mode in rapid scaling is assuming that more agents equals more capacity without accounting for supervisor bandwidth. UpNoun maintains a strict 1:10 supervisor-to-agent ratio during scale periods, even if it means paying for supervisory capacity ahead of demand.' },
      { type: 'cta', text: 'Planning a scale event? Let\'s talk about your timeline.' },
    ],
  },
]

function BlogPostContent({ block, i }) {
  switch (block.type) {
    case 'lead':
      return <p key={i} className="text-lg text-slate-300 leading-relaxed mb-6 font-medium border-l-2 border-indigo-500 pl-4">{block.text}</p>
    case 'h2':
      return <h2 key={i} className="text-xl font-heading font-bold text-white mt-10 mb-4">{block.text}</h2>
    case 'p':
      return <p key={i} className="text-slate-400 leading-relaxed mb-4">{block.text}</p>
    case 'list':
      return (
        <ul key={i} className="space-y-2 mb-6">
          {block.items.map((item, j) => (
            <li key={j} className="flex items-start gap-2.5 text-slate-400 text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0 mt-2" />
              {item}
            </li>
          ))}
        </ul>
      )
    case 'stats':
      return (
        <div key={i} className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8 p-6 glass-card rounded-2xl">
          {block.items.map((s, j) => (
            <div key={j} className="text-center">
              <p className="text-2xl font-extrabold gradient-text font-heading leading-none">{s.metric}</p>
              <p className="text-slate-500 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      )
    case 'cta':
      return (
        <div key={i} className="mt-10 p-8 glass-card text-center rounded-2xl border border-indigo-500/30">
          <p className="text-white font-heading font-bold text-lg mb-4">{block.text}</p>
          <Link to="/contact" className="btn-primary inline-flex">Get in Touch <ArrowRight className="w-4 h-4" /></Link>
        </div>
      )
    default:
      return null
  }
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) {
    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <div className="min-h-screen flex items-center justify-center flex-col gap-4 pt-24">
          <p className="text-slate-400 text-xl">Post not found</p>
          <Link to="/blog" className="btn-primary inline-flex">← Back to Blog</Link>
        </div>
      </motion.div>
    )
  }

  const currentIndex = blogPosts.findIndex(p => p.slug === slug)
  const prevPost = blogPosts[currentIndex - 1] || null
  const nextPost = blogPosts[currentIndex + 1] || null

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>{post.title} — UpNoun Blog</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="container-max relative z-10 max-w-3xl mx-auto">
          <ScrollReveal>
            <Link to="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 text-sm mb-8 transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Blog
            </Link>
            <div className="flex flex-wrap gap-3 mb-5">
              <span className="badge">{post.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-indigo-400" />{post.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-indigo-400" />{post.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-indigo-400" />{post.readTime} read</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24 px-4">
        <div className="container-max max-w-3xl mx-auto">
          {/* Featured image / emoji */}
          <ScrollReveal>
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-white/10 flex items-center justify-center text-8xl mb-10 glass-card">
              {post.emoji}
            </div>
          </ScrollReveal>

          {/* Article body */}
          <ScrollReveal>
            <div className="prose-custom">
              {post.content.map((block, i) => (
                <BlogPostContent key={i} block={block} i={i} />
              ))}
            </div>
          </ScrollReveal>

          {/* Prev / Next */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-10">
            {prevPost ? (
              <Link to={`/blog/${prevPost.slug}`} className="glass-card p-5 group hover:border-indigo-500/40 transition-all">
                <p className="text-xs text-slate-500 mb-2 flex items-center gap-1"><ArrowLeft className="w-3 h-3" /> Previous</p>
                <p className="text-sm text-white font-semibold group-hover:text-indigo-300 transition-colors leading-snug">{prevPost.title}</p>
              </Link>
            ) : <div />}
            {nextPost ? (
              <Link to={`/blog/${nextPost.slug}`} className="glass-card p-5 group hover:border-indigo-500/40 transition-all text-right">
                <p className="text-xs text-slate-500 mb-2 flex items-center gap-1 justify-end">Next <ArrowRight className="w-3 h-3" /></p>
                <p className="text-sm text-white font-semibold group-hover:text-indigo-300 transition-colors leading-snug">{nextPost.title}</p>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
