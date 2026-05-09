import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Trash2, Eye, LayoutDashboard, Briefcase, FileText, LogOut, Search, Layers, Send, X, RotateCcw } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'
import Logo from '../../components/common/Logo'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Mail, label: 'Contacts', path: '/admin/contacts', active: true },
  { icon: Briefcase, label: 'Applications', path: '/admin/careers' },
  { icon: Layers, label: 'Job Posts', path: '/admin/jobs' },
  { icon: FileText, label: 'Blog', path: '/admin/blog' },
  { icon: Trash2, label: 'Trash', path: '/admin/trash' },
]

const loadContacts = () =>
  JSON.parse(localStorage.getItem('upnoun_contacts') || '[]')
    .map(c => ({ ...c, _id: String(c.id), status: c.status || 'new' }))

export default function AdminContacts() {
  const [contacts, setContacts] = useState(loadContacts)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [replyMode, setReplyMode] = useState(false)
  const [replySubject, setReplySubject] = useState('')
  const [replyBody, setReplyBody] = useState('')
  const { logout } = useAuth()
  const navigate = useNavigate()

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    (c.company || '').toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = (id) => {
    const contact = contacts.find(c => c._id === id)
    const trash = JSON.parse(localStorage.getItem('upnoun_trash') || '[]')
    trash.unshift({ id: Date.now(), type: 'contact', data: contact, deletedAt: new Date().toISOString() })
    localStorage.setItem('upnoun_trash', JSON.stringify(trash))
    const remaining = contacts.filter(c => c._id !== id)
    setContacts(remaining)
    localStorage.setItem('upnoun_contacts', JSON.stringify(remaining.map(c => ({ ...c, id: c._id }))))
    setDeleteId(null)
    if (selected?._id === id) { setSelected(null); setReplyMode(false) }
    toast.success('Moved to trash!')
  }

  const openReply = (contact) => {
    setReplySubject(`Re: Your inquiry about ${contact.service || 'UpNoun Services'}`)
    setReplyBody(`Hi ${contact.name},\n\nThank you for reaching out to UpNoun Global Solutions.\n\n`)
    setReplyMode(true)
  }

  const sendReply = () => {
    const mailto = `mailto:${selected.email}?subject=${encodeURIComponent(replySubject)}&body=${encodeURIComponent(replyBody)}`
    window.open(mailto, '_blank')
    toast.success('Email client opened!')
    setReplyMode(false)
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
        <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/10 px-6 py-4">
          <h1 className="text-xl font-heading font-bold text-white">Contact Inquiries</h1>
          <p className="text-slate-500 text-xs">{contacts.length} total messages</p>
        </header>

        <div className="p-6">
          <div className="relative max-w-sm mb-5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search contacts..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-white/10">
                <tr>
                  {['Name', 'Phone', 'Company', 'Service', 'Date', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(c => (
                  <tr key={c._id} onClick={() => { setSelected(c); setReplyMode(false) }} className="hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-4 py-3">
                      <p className="text-white text-sm font-medium">{c.name}</p>
                      <p className="text-slate-500 text-xs">{c.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{c.phone || '—'}</td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{c.company || '—'}</td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{c.service || '—'}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full border ${c.status === 'new' ? 'text-green-400 bg-green-400/10 border-green-400/20' : 'text-blue-400 bg-blue-400/10 border-blue-400/20'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 flex items-center gap-1" onClick={e => e.stopPropagation()}>
                      <button onClick={() => { setSelected(c); setReplyMode(false) }}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer" aria-label="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteId(c._id)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors cursor-pointer" aria-label="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="text-center text-slate-500 py-12 text-sm">No contacts found.</p>
            )}
          </div>
        </div>
      </div>

      {/* Detail / Reply Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => { setSelected(null); setReplyMode(false) }}>
          <div className="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>

            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <h2 className="text-white font-heading font-bold text-lg">{selected.name}</h2>
                <p className="text-slate-500 text-xs mt-0.5">{selected.company || selected.email}</p>
              </div>
              <button onClick={() => { setSelected(null); setReplyMode(false) }}
                className="text-slate-400 hover:text-white cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {!replyMode ? (
              <>
                <div className="px-6 py-4">
                  {[
                    ['Email', selected.email],
                    ['Phone', selected.phone || '—'],
                    ['Company', selected.company || '—'],
                    ['Service', selected.service || '—'],
                    ['Date', new Date(selected.createdAt).toLocaleString()],
                  ].map(([label, value]) => (
                    <div key={label} className="flex gap-4 py-2.5 border-b border-white/5">
                      <span className="text-slate-500 text-sm w-20 flex-shrink-0">{label}</span>
                      <span className="text-slate-300 text-sm">{value}</span>
                    </div>
                  ))}
                  <div className="py-3">
                    <span className="text-slate-500 text-sm block mb-2">Message</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{selected.message}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 flex gap-3 border-t border-white/10 pt-4">
                  <button onClick={() => setDeleteId(selected._id)}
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
              <div className="px-6 py-5">
                <p className="text-slate-400 text-xs mb-4">To: <span className="text-indigo-300 font-medium">{selected.email}</span></p>
                <div className="mb-3">
                  <label className="text-slate-500 text-xs block mb-1">Subject</label>
                  <input value={replySubject} onChange={e => setReplySubject(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors" />
                </div>
                <div className="mb-4">
                  <label className="text-slate-500 text-xs block mb-1">Message</label>
                  <textarea rows={7} value={replyBody} onChange={e => setReplyBody(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none" />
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
                <p className="text-slate-600 text-xs text-center mt-3">Opens your email client with message pre-filled.</p>
              </div>
            )}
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
            <h3 className="text-white font-heading font-bold text-center mb-2">Delete this Contact?</h3>
            <p className="text-slate-500 text-sm text-center mb-6">This message will be permanently removed.</p>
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
