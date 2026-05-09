import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Calendar, Clock, ArrowRight, User } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import { blogPosts } from './BlogPost'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

export default function Blog() {
  const featured = blogPosts[0]
  const rest = blogPosts.slice(1)

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Blog — UpNoun Insights</title></Helmet>

      <section className="relative pt-36 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Enterprise Insights</span>
            <h1 className="section-title mb-6">The UpNoun<br /><span className="gradient-text">Knowledge Hub</span></h1>
            <p className="section-subtitle max-w-2xl mx-auto">Expert perspectives on BPO, tech support, AI automation, and enterprise operations — from practitioners who live it daily.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          {/* Featured post */}
          <ScrollReveal className="mb-10">
            <Link to={`/blog/${featured.slug}`} className="block group">
              <GlassCard className="group cursor-pointer hover:border-indigo-500/40 transition-all" glow>
                <div className="grid md:grid-cols-5 gap-8 items-center">
                  <div className="md:col-span-3">
                    <div className="flex gap-3 mb-4">
                      <span className="badge">Featured</span>
                      <span className="text-xs text-slate-500 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">{featured.category}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">{featured.title}</h2>
                    <p className="text-slate-400 mb-4 leading-relaxed">{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{featured.author}</span>
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{featured.date}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{featured.readTime} read</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm text-indigo-400 font-medium group-hover:gap-3 transition-all">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="md:col-span-2">
                    <div className="aspect-video rounded-xl bg-gradient-to-br from-indigo-600/30 to-purple-600/30 border border-indigo-500/20 flex items-center justify-center text-7xl">
                      {featured.emoji}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Link>
          </ScrollReveal>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <ScrollReveal key={post.slug} delay={i * 0.07}>
                <Link to={`/blog/${post.slug}`} className="block h-full group">
                  <GlassCard className="h-full cursor-pointer hover:border-indigo-500/40 transition-all" glow>
                    <div className="aspect-video rounded-xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-white/5 mb-5 flex items-center justify-center text-5xl">
                      {post.emoji}
                    </div>
                    <span className="text-xs text-indigo-400 font-medium">{post.category}</span>
                    <h3 className="text-white font-heading font-bold mt-2 mb-3 group-hover:text-indigo-300 transition-colors">{post.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-white/10">
                      <span>{post.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                    </div>
                  </GlassCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}
