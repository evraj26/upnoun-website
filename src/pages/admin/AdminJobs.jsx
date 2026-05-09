import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Briefcase, FileText, LayoutDashboard, LogOut, Plus, Trash2, Search, X, Layers } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/common/Logo'
import toast from 'react-hot-toast'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Mail, label: 'Contacts', path: '/admin/contacts' },
  { icon: Briefcase, label: 'Applications', path: '/admin/careers' },
  { icon: Layers, label: 'Job Posts', path: '/admin/jobs', active: true },
  { icon: FileText, label: 'Blog', path: '/admin/blog' },
]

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

const loadJobs = () => {
  const saved = localStorage.getItem('upnoun_jobs_v2')
  return saved ? JSON.parse(saved) : defaultJobs
}

const saveJobs = (jobs) => {
  localStorage.setItem('upnoun_jobs_v2', JSON.stringify(jobs))
}

const emptyForm = {
  title: '', dept: '', location: '', type: 'Full-time', level: 'Mid', skillsRaw: '',
}

export default function AdminJobs() {
  const [jobs, setJobs] = useState(loadJobs)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [deleteId, setDeleteId] = useState(null)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const filtered = jobs.filter(j =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.dept.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.title || !form.dept || !form.location) {
      toast.error('Title, Department and Location are required')
      return
    }
    const newJob = {
      id: Date.now(),
      title: form.title,
      dept: form.dept,
      location: form.location,
      type: form.type,
      level: form.level,
      skills: form.skillsRaw.split(',').map(s => s.trim()).filter(Boolean),
    }
    const updated = [newJob, ...jobs]
    setJobs(updated)
    saveJobs(updated)
    setForm(emptyForm)
    setShowForm(false)
    toast.success('Job post added successfully!')
  }

  const handleDelete = (id) => {
    const updated = jobs.filter(j => j.id !== id)
    setJobs(updated)
    saveJobs(updated)
    setDeleteId(null)
    toast.success('Job deleted successfully!')
  }

  return (
    <div className="min-h-screen bg-dark-900 flex">
      <aside className="fixed top-0 left-0 h-full w-60 bg-dark-800/90 backdrop-blur-xl border-r border-white/10 z-40 flex flex-col">
        <div className="flex items-center p-4 border-b border-white/10 min-h-[72px]"><Logo size="sm" /></div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(({ icon: Icon, label, path, active }) => (
            <Link key={path} to={path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${active ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/8'}`}>
              <Icon className="w-5 h-5" />{label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button onClick={() => { logout(); navigate('/admin/login') }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all w-full cursor-pointer text-sm">
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </aside>

      <div className="ml-60 flex-1">
        <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-heading font-bold text-white">Job Posts</h1>
            <p className="text-slate-500 text-xs">{jobs.length} active listings</p>
          </div>
          <button onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer transition-colors">
            <Plus className="w-4 h-4" /> New Job Post
          </button>
        </header>

        <div className="p-6">
          <div className="relative max-w-sm mb-5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search job posts..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-white/10">
                <tr>
                  {['Job Title', 'Department', 'Location', 'Type', 'Level', 'Action'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.length === 0 && (
                  <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-500 text-sm">No job posts found</td></tr>
                )}
                {filtered.map(j => (
                  <tr key={j.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-white text-sm font-medium">{j.title}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {(j.skills || []).slice(0, 3).map(s => (
                          <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">{s}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{j.dept}</td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{j.location}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">{j.type}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{j.level}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setDeleteId(j.id)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Job Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="text-white font-heading font-bold text-lg">New Job Post</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="px-6 py-5 space-y-4">
              <div>
                <label className="text-slate-400 text-xs block mb-1.5">Job Title *</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                  placeholder="e.g. Customer Support Agent"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 text-xs block mb-1.5">Department *</label>
                  <input value={form.dept} onChange={e => setForm({...form, dept: e.target.value})}
                    placeholder="e.g. Operations"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
                </div>
                <div>
                  <label className="text-slate-400 text-xs block mb-1.5">Location *</label>
                  <input value={form.location} onChange={e => setForm({...form, location: e.target.value})}
                    placeholder="e.g. Jabalpur / Remote"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 text-xs block mb-1.5">Job Type</label>
                  <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer">
                    <option className="bg-dark-800">Full-time</option>
                    <option className="bg-dark-800">Part-time</option>
                    <option className="bg-dark-800">Contract</option>
                    <option className="bg-dark-800">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 text-xs block mb-1.5">Level</label>
                  <select value={form.level} onChange={e => setForm({...form, level: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer">
                    <option className="bg-dark-800">Entry</option>
                    <option className="bg-dark-800">Mid</option>
                    <option className="bg-dark-800">Senior</option>
                    <option className="bg-dark-800">Lead</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-slate-400 text-xs block mb-1.5">Required Skills (comma separated)</label>
                <input value={form.skillsRaw} onChange={e => setForm({...form, skillsRaw: e.target.value})}
                  placeholder="e.g. Excel, Communication, CRM"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 text-sm cursor-pointer transition-colors">
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-2.5 rounded-xl cursor-pointer transition-colors">
                  <Plus className="w-4 h-4" /> Post Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setDeleteId(null)}>
          <div className="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="text-white font-heading font-bold text-center mb-2">Delete this Job?</h3>
            <p className="text-slate-500 text-sm text-center mb-6">This job will also be removed from the Careers page.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 text-sm cursor-pointer transition-colors">
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteId)}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold text-sm py-2.5 rounded-xl cursor-pointer transition-colors">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
