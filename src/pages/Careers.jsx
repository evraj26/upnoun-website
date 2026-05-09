import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { MapPin, Clock, Briefcase, ChevronDown, Upload, Send, Search } from 'lucide-react'
import ScrollReveal from '../components/common/ScrollReveal'
import GlassCard from '../components/common/GlassCard'
import toast from 'react-hot-toast'
import { supabase } from '../lib/supabase'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

const defaultJobs = [
  {
    id: 1,
    title: 'Customer Service Executive — Email Process',
    dept: 'Customer Service',
    location: 'Work From Home',
    type: 'Full-time',
    level: 'Entry',
    skills: ['Email Writing', 'Grammar', 'CRM', 'Typing Speed 30+ WPM', 'Problem Solving'],
  },
  {
    id: 2,
    title: 'Customer Service Executive — Chat Process',
    dept: 'Customer Service',
    location: 'Work From Home',
    type: 'Full-time',
    level: 'Entry',
    skills: ['Live Chat Support', 'Multitasking', 'Typing Speed 40+ WPM', 'CRM', 'Quick Response'],
  },
  {
    id: 3,
    title: 'Customer Service Executive — Voice / Blended Process',
    dept: 'Customer Service',
    location: 'Work From Home',
    type: 'Full-time',
    level: 'Entry',
    skills: ['Verbal Communication', 'English Speaking', 'Email & Chat', 'CRM', 'Active Listening'],
  },
]

const saved = localStorage.getItem('upnoun_jobs_v2')
const jobs = saved ? JSON.parse(saved) : defaultJobs

const perks = [
  { emoji: '🌍', title: 'Remote-First', desc: 'Work from anywhere with flexible hours' },
  { emoji: '📈', title: 'Career Growth', desc: '80% of leaders promoted from within' },
  { emoji: '🏥', title: 'Full Benefits', desc: 'Health, dental, vision, and life insurance' },
  { emoji: '🎓', title: 'Learning Budget', desc: '$2,000 annual learning & certification fund' },
  { emoji: '🎉', title: 'Team Culture', desc: 'Annual retreats, team events, and celebrations' },
  { emoji: '💰', title: 'Competitive Pay', desc: 'Top-quartile compensation + bonuses' },
]

function JobCard({ job, onApply }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <GlassCard className="cursor-pointer" hover={false}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="badge">{job.dept}</span>
            <span className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/10">{job.level}</span>
            <span className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/10">{job.type}</span>
          </div>
          <h3 className="text-white font-heading font-bold text-lg mb-2">{job.title}</h3>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
            <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" />{job.dept}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{job.type}</span>
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Expand job"
          >
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
          <button
            onClick={() => onApply(job)}
            className="btn-primary py-2 px-4 text-sm"
          >
            Apply
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-sm text-slate-400 mb-3">Key Skills Required:</p>
              <div className="flex flex-wrap gap-2">
                {job.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 text-xs rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}

export default function Careers() {
  const [applyJob, setApplyJob] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', coverLetter: '' })
  const [resumeFile, setResumeFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = jobs.filter(j =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.dept.toLowerCase().includes(search.toLowerCase()) ||
    j.location.toLowerCase().includes(search.toLowerCase())
  )

  const handleApply = async (e) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)

    // Validate file type
    if (resumeFile) {
      const ext = resumeFile.name.split('.').pop().toLowerCase()
      if (!['pdf', 'doc', 'docx'].includes(ext)) {
        toast.error('Only PDF, DOC, DOCX files are allowed.')
        setLoading(false)
        return
      }
      if (resumeFile.size > 3 * 1024 * 1024) {
        toast.error('File size must be under 3MB.')
        setLoading(false)
        return
      }
    }

    // Read file as base64 so admin can download it
    let resumeData = null
    if (resumeFile) {
      resumeData = await new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = (ev) => resolve(ev.target.result)
        reader.readAsDataURL(resumeFile)
      })
    }

    const record = {
      job_title: applyJob.title,
      name: form.name,
      email: form.email,
      phone: form.phone,
      cover_letter: form.coverLetter,
      resume_name: resumeFile?.name || null,
      resume_data: resumeData,
      status: 'new',
    }
    const { error } = await supabase.from('applications').insert([record])
    if (error) {
      // fallback localStorage
      const saved = JSON.parse(localStorage.getItem('upnoun_applications') || '[]')
      saved.push({ id: Date.now(), jobTitle: applyJob.title, ...form, resumeName: resumeFile?.name || null, resumeData, createdAt: new Date().toISOString(), status: 'new' })
      localStorage.setItem('upnoun_applications', JSON.stringify(saved))
    }
    toast.success("Application submitted! We'll be in touch within 48 hours.")
    setApplyJob(null)
    setForm({ name: '', email: '', phone: '', coverLetter: '' })
    setResumeFile(null)
    setLoading(false)
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <Helmet><title>Careers — UpNoun</title></Helmet>

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="container-max relative z-10 text-center">
          <ScrollReveal>
            <span className="badge mb-6 inline-flex">Join UpNoun</span>
            <h1 className="section-title mb-6">
              Build the Future of
              <br />
              <span className="gradient-text">Enterprise Support</span>
            </h1>
            <p className="section-subtitle max-w-2xl mx-auto mb-8">
              Join 15,000+ professionals across 40 countries who are redefining what's possible in BPO and tech support.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="px-5 py-2.5 glass rounded-xl text-sm text-slate-300"><span className="text-indigo-400 font-semibold">150+</span> Open Positions</div>
              <div className="px-5 py-2.5 glass rounded-xl text-sm text-slate-300"><span className="text-indigo-400 font-semibold">40+</span> Countries</div>
              <div className="px-5 py-2.5 glass rounded-xl text-sm text-slate-300"><span className="text-indigo-400 font-semibold">80%</span> Internal Promotions</div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal className="text-center mb-10">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">Why Work at <span className="gradient-text">UpNoun</span></h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {perks.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.06}>
                <GlassCard className="text-center" glow>
                  <p className="text-3xl mb-3">{p.emoji}</p>
                  <h3 className="text-white font-semibold text-sm font-heading mb-1">{p.title}</h3>
                  <p className="text-slate-500 text-xs">{p.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Job listings */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container-max">
          <ScrollReveal className="mb-8">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <h2 className="text-2xl font-heading font-bold text-white">
                Open Positions <span className="text-slate-500 font-normal text-lg">({filtered.length})</span>
              </h2>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search roles..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {filtered.map((job, i) => (
              <ScrollReveal key={job.id} delay={i * 0.04}>
                <JobCard job={job} onApply={setApplyJob} />
              </ScrollReveal>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-slate-500 py-12">No positions found for your search.</p>
            )}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {applyJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={e => e.target === e.currentTarget && setApplyJob(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-xl glass-card p-8 relative max-h-[90vh] overflow-y-auto"
            >
              <button onClick={() => setApplyJob(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer">✕</button>
              <h2 className="text-xl font-heading font-bold text-white mb-1">Apply for Position</h2>
              <p className="text-indigo-400 text-sm mb-6">{applyJob.title}</p>

              <form onSubmit={handleApply} className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="app-name">Full Name *</label>
                  <input id="app-name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    placeholder="Your full name" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="app-email">Email *</label>
                    <input id="app-email" type="text" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="app-phone">Phone</label>
                    <input id="app-phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                      placeholder="+1 555 000 0000" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="app-resume">Resume / CV * <span className="text-slate-600">(PDF, DOC, DOCX — max 3MB)</span></label>
                  <div className="relative">
                    <input id="app-resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={e => setResumeFile(e.target.files[0] || null)}
                      className="hidden" required />
                    <label htmlFor="app-resume"
                      className={`flex items-center gap-3 w-full bg-white/5 border border-dashed rounded-xl px-4 py-3 text-sm transition-colors cursor-pointer ${resumeFile ? 'border-indigo-500 text-indigo-300' : 'border-white/10 text-slate-400 hover:border-indigo-500'}`}>
                      <Upload className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                      <span className="truncate">{resumeFile ? resumeFile.name : 'Click to upload PDF, DOC, DOCX'}</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block" htmlFor="app-cover">Cover Letter</label>
                  <textarea id="app-cover" rows={4} value={form.coverLetter} onChange={e => setForm({...form, coverLetter: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    placeholder="Tell us why you're a great fit..." />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                  {loading ? 'Submitting...' : <><Send className="w-4 h-4" /> Submit Application</>}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
