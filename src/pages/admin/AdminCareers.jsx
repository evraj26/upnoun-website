import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Briefcase, FileText, LayoutDashboard, LogOut, Eye, Search, Send, CheckCircle, XCircle, Clock, Settings, Layers, Trash2, Download, Hourglass } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/common/Logo'
import toast from 'react-hot-toast'
import emailjs from '@emailjs/browser'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Mail, label: 'Contacts', path: '/admin/contacts' },
  { icon: Briefcase, label: 'Applications', path: '/admin/careers', active: true },
  { icon: Layers, label: 'Job Posts', path: '/admin/jobs' },
  { icon: FileText, label: 'Blog', path: '/admin/blog' },
  { icon: Trash2, label: 'Trash', path: '/admin/trash' },
]

const loadApps = () =>
  JSON.parse(localStorage.getItem('upnoun_applications') || '[]')
    .map(a => ({ ...a, _id: String(a.id), status: a.status || 'new' }))

export default function AdminCareers() {
  const [apps, setApps] = useState(loadApps)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [replyMode, setReplyMode] = useState(false)
  const [replySubject, setReplySubject] = useState('')
  const [replyBody, setReplyBody] = useState('')
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleDelete = (id) => {
    const app = apps.find(a => a._id === id)
    const trash = JSON.parse(localStorage.getItem('upnoun_trash') || '[]')
    trash.unshift({ id: Date.now(), type: 'application', data: app, deletedAt: new Date().toISOString() })
    localStorage.setItem('upnoun_trash', JSON.stringify(trash))
    const remaining = apps.filter(a => a._id !== id)
    setApps(remaining)
    localStorage.setItem('upnoun_applications', JSON.stringify(remaining.map(a => ({ ...a, id: a._id }))))
    if (selected?._id === id) setSelected(null)
    toast.success('Moved to trash!')
  }

  const openReply = (app) => {
    setReplySubject(`Re: Your application for ${app.jobTitle} at UpNoun`)
    setReplyBody(`Hi ${app.name},\n\nThank you for applying for the ${app.jobTitle} position at UpNoun.\n\n`)
    setReplyMode(true)
  }

  const sendReply = () => {
    const mailto = `mailto:${selected.email}?subject=${encodeURIComponent(replySubject)}&body=${encodeURIComponent(replyBody)}`
    window.open(mailto, '_blank')
    toast.success('Email client opened with your reply!')
    setReplyMode(false)
  }

  const statusMessages = {
    reviewing: 'We have received your application and our team is currently reviewing it. We will get back to you soon.',
    shortlisted: 'Congratulations! We are pleased to inform you that you have been shortlisted for this position. Our team will contact you shortly to schedule the next steps.',
    rejected: 'Thank you for your interest in UpNoun. After careful consideration, we regret to inform you that we will not be moving forward with your application at this time. We appreciate your time and encourage you to apply for future openings.',
  }

  const updateStatus = async (id, status) => {
    setApps(prev => {
      const updated = prev.map(a => a._id === id ? { ...a, status } : a)
      localStorage.setItem('upnoun_applications', JSON.stringify(updated.map(a => ({ ...a, id: a._id }))))
      return updated
    })
    const app = apps.find(a => a._id === id)
    setSelected(prev => prev ? { ...prev, status } : prev)

    // Send email notification via EmailJS
    const ejsServiceId = localStorage.getItem('ejs_service_id')
    const ejsTemplateId = localStorage.getItem('ejs_template_id')
    const ejsPublicKey = localStorage.getItem('ejs_public_key')

    if (ejsServiceId && ejsTemplateId && ejsPublicKey && app?.email) {
      const statusLabel = { reviewing: 'Under Review', shortlisted: 'Shortlisted', rejected: 'Not Selected' }[status]
      try {
        await emailjs.send(ejsServiceId, ejsTemplateId, {
          to_name: app.name,
          to_email: app.email,
          job_title: app.jobTitle,
          status_label: statusLabel,
          status_message: statusMessages[status],
          from_name: 'UpNoun HR Team',
        }, ejsPublicKey)
        toast.success(`Status updated & email sent to ${app.name}!`)
      } catch {
        toast.success(`Status updated to "${status}"`)
        toast.error('Email could not be sent. Check EmailJS settings.')
      }
    } else {
      toast.success(`Status updated to "${status}"`)
      if (!ejsServiceId) toast('⚙️ Setup EmailJS to auto-notify applicants', { icon: '💡', duration: 4000 })
    }
  }

  const [showSettings, setShowSettings] = useState(false)
  const [ejsForm, setEjsForm] = useState({
    service_id: localStorage.getItem('ejs_service_id') || '',
    template_id: localStorage.getItem('ejs_template_id') || '',
    public_key: localStorage.getItem('ejs_public_key') || '',
  })

  const saveEjsSettings = () => {
    localStorage.setItem('ejs_service_id', ejsForm.service_id)
    localStorage.setItem('ejs_template_id', ejsForm.template_id)
    localStorage.setItem('ejs_public_key', ejsForm.public_key)
    toast.success('EmailJS settings saved!')
    setShowSettings(false)
  }

  const [activeTab, setActiveTab] = useState('all')

  const tabs = [
    { key: 'all',        label: 'All' },
    { key: 'new',        label: 'New' },
    { key: 'pending',    label: 'Pending' },
    { key: 'reviewing',  label: 'Reviewing' },
    { key: 'shortlisted',label: 'Shortlisted' },
    { key: 'rejected',   label: 'Rejected' },
  ]

  const filtered = apps.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.jobTitle.toLowerCase().includes(search.toLowerCase())
    const matchTab = activeTab === 'all' || a.status === activeTab
    return matchSearch && matchTab
  })

  const statusColor = (s) => ({
    new:         'text-green-400 bg-green-400/10 border-green-400/20',
    pending:     'text-orange-400 bg-orange-400/10 border-orange-400/20',
    reviewing:   'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    shortlisted: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    rejected:    'text-red-400 bg-red-400/10 border-red-400/20',
  }[s] || '')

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
            <h1 className="text-xl font-heading font-bold text-white">Career Applications</h1>
            <p className="text-slate-500 text-xs">{apps.length} total applications</p>
          </div>
          <button onClick={() => setShowSettings(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 text-sm cursor-pointer transition-colors">
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Email Settings</span>
          </button>
        </header>

        <div className="p-6">
          {/* Status tabs */}
          <div className="flex flex-wrap gap-2 mb-5">
            {tabs.map(t => {
              const count = t.key === 'all' ? apps.length : apps.filter(a => a.status === t.key).length
              const tabColor = {
                all:         activeTab === t.key ? 'bg-white/15 text-white border-white/20' : 'text-slate-400 border-white/10 hover:text-white hover:bg-white/8',
                new:         activeTab === t.key ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'text-slate-400 border-white/10 hover:text-green-300 hover:bg-green-500/10',
                pending:     activeTab === t.key ? 'bg-orange-500/20 text-orange-300 border-orange-500/30' : 'text-slate-400 border-white/10 hover:text-orange-300 hover:bg-orange-500/10',
                reviewing:   activeTab === t.key ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' : 'text-slate-400 border-white/10 hover:text-yellow-300 hover:bg-yellow-500/10',
                shortlisted: activeTab === t.key ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' : 'text-slate-400 border-white/10 hover:text-blue-300 hover:bg-blue-500/10',
                rejected:    activeTab === t.key ? 'bg-red-500/20 text-red-300 border-red-500/30' : 'text-slate-400 border-white/10 hover:text-red-300 hover:bg-red-500/10',
              }[t.key]
              return (
                <button key={t.key} onClick={() => setActiveTab(t.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${tabColor}`}>
                  {t.label}
                  <span className="text-xs px-1.5 py-0.5 rounded-full bg-white/10">{count}</span>
                </button>
              )
            })}
          </div>

          {/* Search */}
          <div className="flex gap-3 mb-5">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search applications..."
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
            </div>
          </div>

          <div className="glass-card overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-white/10">
                <tr>
                  {['Applicant', 'Position', 'Resume', 'Date', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(a => (
                  <tr key={a._id} onClick={() => setSelected(a)} className="hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-4 py-3">
                      <p className="text-white text-sm font-medium">{a.name}</p>
                      <p className="text-slate-500 text-xs">{a.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{a.jobTitle}</td>
                    <td className="px-4 py-3">
                      {a.resumeData ? (
                        <a href={a.resumeData} download={a.resumeName || 'resume'}
                          className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 text-xs cursor-pointer transition-colors"
                          onClick={e => e.stopPropagation()}>
                          <Download className="w-3.5 h-3.5" />
                          <span className="truncate max-w-[80px]">{a.resumeName || 'Download'}</span>
                        </a>
                      ) : (
                        <span className="text-slate-600 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{new Date(a.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full border ${statusColor(a.status)}`}>{a.status}</span>
                    </td>
                    <td className="px-4 py-3 flex items-center gap-1" onClick={e => e.stopPropagation()}>
                      <button onClick={() => setSelected(a)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer" aria-label="View application">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(a._id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors cursor-pointer" aria-label="Delete">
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

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => { setSelected(null); setReplyMode(false) }}>
          <div className="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <h2 className="text-white font-heading font-bold text-lg">{selected.name}</h2>
                <p className="text-slate-500 text-xs mt-0.5">{selected.jobTitle}</p>
              </div>
              <button onClick={() => { setSelected(null); setReplyMode(false) }} className="text-slate-400 hover:text-white cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors">✕</button>
            </div>

            {!replyMode ? (
              <>
                {/* Details */}
                <div className="px-6 py-4 space-y-0">
                  {[
                    ['Email', selected.email],
                    ['Phone', selected.phone || '—'],
                    ['Applied', new Date(selected.createdAt).toLocaleString()],
                  ].map(([label, value]) => (
                    <div key={label} className="flex gap-4 py-2.5 border-b border-white/5">
                      <span className="text-slate-500 text-sm w-20 flex-shrink-0">{label}</span>
                      <span className="text-slate-300 text-sm">{value}</span>
                    </div>
                  ))}

                  {/* Resume download */}
                  <div className="flex gap-4 py-2.5 border-b border-white/5 items-center">
                    <span className="text-slate-500 text-sm w-20 flex-shrink-0">Resume</span>
                    {selected.resumeData ? (
                      <a
                        href={selected.resumeData}
                        download={selected.resumeName || 'resume'}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 text-xs font-medium hover:bg-indigo-500/25 transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {selected.resumeName || 'Download Resume'}
                      </a>
                    ) : (
                      <span className="text-slate-500 text-sm">Not uploaded</span>
                    )}
                  </div>

                  <div className="py-3">
                    <span className="text-slate-500 text-sm block mb-2">Cover Letter</span>
                    <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.coverLetter || '—'}</p>
                  </div>
                </div>

                {/* Status buttons */}
                <div className="px-6 py-3 border-t border-white/10">
                  <p className="text-slate-500 text-xs mb-2 uppercase tracking-wider">Update Status</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'pending',     label: 'Pending',    icon: Hourglass,    color: 'text-orange-400 border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20' },
                      { key: 'reviewing',   label: 'Reviewing',  icon: Clock,        color: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20' },
                      { key: 'shortlisted', label: 'Shortlist',  icon: CheckCircle,  color: 'text-blue-400 border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20' },
                      { key: 'rejected',    label: 'Reject',     icon: XCircle,      color: 'text-red-400 border-red-500/30 bg-red-500/10 hover:bg-red-500/20' },
                    ].map(({ key, label, icon: Icon, color }) => (
                      <button key={key} onClick={() => updateStatus(selected._id, key)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${color} ${selected.status === key ? 'ring-1 ring-current' : ''}`}>
                        <Icon className="w-3.5 h-3.5" />{label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="px-6 py-4 border-t border-white/10 flex gap-3">
                  <button onClick={() => handleDelete(selected._id)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 text-sm cursor-pointer transition-colors">
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                  <button onClick={() => openReply(selected)}
                    className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-2.5 rounded-xl cursor-pointer transition-colors">
                    <Mail className="w-4 h-4" /> Compose Reply
                  </button>
                </div>
              </>
            ) : (
              /* Reply Compose */
              <div className="px-6 py-4">
                <p className="text-slate-400 text-xs mb-4">
                  To: <span className="text-indigo-300 font-medium">{selected.email}</span>
                </p>
                <div className="mb-3">
                  <label className="text-slate-500 text-xs block mb-1">Subject</label>
                  <input
                    value={replySubject}
                    onChange={e => setReplySubject(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="mb-4">
                  <label className="text-slate-500 text-xs block mb-1">Message</label>
                  <textarea
                    rows={8}
                    value={replyBody}
                    onChange={e => setReplyBody(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setReplyMode(false)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 text-sm cursor-pointer transition-colors">
                    Back
                  </button>
                  <button onClick={sendReply}
                    className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-2.5 rounded-xl cursor-pointer transition-colors">
                    <Send className="w-4 h-4" /> Send Reply
                  </button>
                </div>
                <p className="text-slate-600 text-xs text-center mt-3">Clicking "Send Reply" will open your email client with this message pre-filled.</p>
              </div>
            )}
          </div>
        </div>
      )}
      {/* EmailJS Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowSettings(false)}>
          <div className="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <h2 className="text-white font-heading font-bold text-lg">EmailJS Settings</h2>
                <p className="text-slate-500 text-xs mt-0.5">Auto-notify applicants on status change</p>
              </div>
              <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-white cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors">✕</button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-4 py-3 text-xs text-indigo-300 leading-relaxed">
                <p className="font-semibold mb-1">Setup steps:</p>
                <ol className="list-decimal list-inside space-y-1 text-indigo-400">
                  <li>Go to <strong>emailjs.com</strong> → free account banao</li>
                  <li>Email Service connect karo (Gmail recommended)</li>
                  <li>Template banao — variables use karo: <code className="bg-white/10 px-1 rounded">{"{{to_name}}"}</code> <code className="bg-white/10 px-1 rounded">{"{{job_title}}"}</code> <code className="bg-white/10 px-1 rounded">{"{{status_label}}"}</code> <code className="bg-white/10 px-1 rounded">{"{{status_message}}"}</code></li>
                  <li>Service ID, Template ID, Public Key yahan paste karo</li>
                </ol>
              </div>
              {[
                { key: 'service_id', label: 'Service ID', placeholder: 'service_xxxxxxx' },
                { key: 'template_id', label: 'Template ID', placeholder: 'template_xxxxxxx' },
                { key: 'public_key', label: 'Public Key', placeholder: 'xxxxxxxxxxxxxxxxxxxx' },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="text-slate-400 text-xs block mb-1.5">{label}</label>
                  <input
                    value={ejsForm[key]}
                    onChange={e => setEjsForm(prev => ({ ...prev, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors font-mono"
                  />
                </div>
              ))}
            </div>
            <div className="px-6 pb-5">
              <button onClick={saveEjsSettings}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm py-2.5 rounded-xl cursor-pointer transition-colors">
                <CheckCircle className="w-4 h-4" /> Save Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
