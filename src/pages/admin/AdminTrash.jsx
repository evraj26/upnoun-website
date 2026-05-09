import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Briefcase, FileText, LayoutDashboard, LogOut, Layers, Trash2, RotateCcw, X, AlertTriangle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/common/Logo'
import toast from 'react-hot-toast'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Mail, label: 'Contacts', path: '/admin/contacts' },
  { icon: Briefcase, label: 'Applications', path: '/admin/careers' },
  { icon: Layers, label: 'Job Posts', path: '/admin/jobs' },
  { icon: FileText, label: 'Blog', path: '/admin/blog' },
  { icon: Trash2, label: 'Trash', path: '/admin/trash', active: true },
]

const loadTrash = () => JSON.parse(localStorage.getItem('upnoun_trash') || '[]')
const saveTrash = (items) => localStorage.setItem('upnoun_trash', JSON.stringify(items))

export default function AdminTrash() {
  const [trash, setTrash] = useState(loadTrash)
  const [selected, setSelected] = useState(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const [tab, setTab] = useState('all')
  const { logout } = useAuth()
  const navigate = useNavigate()

  const filtered = trash.filter(i => tab === 'all' || i.type === tab)

  const restore = (item) => {
    const key = item.type === 'contact' ? 'upnoun_contacts' : 'upnoun_applications'
    const existing = JSON.parse(localStorage.getItem(key) || '[]')
    existing.unshift(item.data)
    localStorage.setItem(key, JSON.stringify(existing))
    const updated = trash.filter(i => i.id !== item.id)
    setTrash(updated)
    saveTrash(updated)
    if (selected?.id === item.id) setSelected(null)
    toast.success('Item restored successfully!')
  }

  const permanentDelete = (id) => {
    const updated = trash.filter(i => i.id !== id)
    setTrash(updated)
    saveTrash(updated)
    if (selected?.id === id) setSelected(null)
    toast.success('Permanently deleted!')
  }

  const clearAll = () => {
    setTrash([])
    saveTrash([])
    setConfirmClear(false)
    toast.success('Trash cleared!')
  }

  const typeColor = (type) => type === 'contact'
    ? 'text-blue-400 bg-blue-400/10 border-blue-400/20'
    : 'text-purple-400 bg-purple-400/10 border-purple-400/20'

  return (
    <div className="min-h-screen bg-dark-900 flex">
      <aside className="fixed top-0 left-0 h-full w-60 bg-dark-800/90 backdrop-blur-xl border-r border-white/10 z-40 flex flex-col">
        <div className="flex items-center p-4 border-b border-white/10 min-h-[72px]"><Logo size="sm" /></div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(({ icon: Icon, label, path, active }) => (
            <Link key={path} to={path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${active ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/8'}`}>
              <Icon className="w-5 h-5" />{label}
              {label === 'Trash' && trash.length > 0 && (
                <span className="ml-auto text-xs bg-red-500/20 text-red-400 border border-red-500/20 px-1.5 py-0.5 rounded-full">{trash.length}</span>
              )}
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
            <h1 className="text-xl font-heading font-bold text-white">Trash</h1>
            <p className="text-slate-500 text-xs">{trash.length} deleted items</p>
          </div>
          {trash.length > 0 && (
            <button onClick={() => setConfirmClear(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 text-sm cursor-pointer transition-colors">
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          )}
        </header>

        <div className="p-6">
          {/* Tabs */}
          <div className="flex gap-2 mb-5">
            {[
              { key: 'all', label: `All (${trash.length})` },
              { key: 'contact', label: `Contacts (${trash.filter(i => i.type === 'contact').length})` },
              { key: 'application', label: `Applications (${trash.filter(i => i.type === 'application').length})` },
            ].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition-colors ${tab === t.key ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/20' : 'text-slate-400 hover:text-white bg-white/5 border border-white/10'}`}>
                {t.label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-7 h-7 text-slate-600" />
              </div>
              <p className="text-slate-500 text-sm">Trash is empty</p>
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead className="border-b border-white/10">
                  <tr>
                    {['Name', 'Type', 'Details', 'Deleted On', 'Actions'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filtered.map(item => (
                    <tr key={item.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3">
                        <p className="text-white text-sm font-medium">{item.data.name}</p>
                        <p className="text-slate-500 text-xs">{item.data.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded-full border capitalize ${typeColor(item.type)}`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400 text-sm">
                        {item.type === 'contact' ? (item.data.service || item.data.company || '—') : item.data.jobTitle}
                      </td>
                      <td className="px-4 py-3 text-slate-500 text-xs">
                        {new Date(item.deletedAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 flex items-center gap-1">
                        <button onClick={() => setSelected(item)}
                          className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer" title="View details">
                          <FileText className="w-4 h-4" />
                        </button>
                        <button onClick={() => restore(item)}
                          className="p-1.5 rounded-lg hover:bg-green-500/10 text-slate-400 hover:text-green-400 transition-colors cursor-pointer" title="Restore">
                          <RotateCcw className="w-4 h-4" />
                        </button>
                        <button onClick={() => permanentDelete(item.id)}
                          className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors cursor-pointer" title="Delete permanently">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <h2 className="text-white font-heading font-bold text-lg">{selected.data.name}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${typeColor(selected.type)}`}>{selected.type}</span>
              </div>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-white cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-6 py-4">
              {Object.entries(selected.data)
                .filter(([k]) => !['id', '_id', 'status'].includes(k))
                .map(([key, value]) => (
                  <div key={key} className="flex gap-4 py-2.5 border-b border-white/5 last:border-0">
                    <span className="text-slate-500 text-sm w-28 flex-shrink-0 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-slate-300 text-sm break-all">{key === 'createdAt' ? new Date(value).toLocaleString() : String(value || '—')}</span>
                  </div>
                ))}
            </div>
            <div className="px-6 pb-5 flex gap-3 border-t border-white/10 pt-4">
              <button onClick={() => { restore(selected); setSelected(null) }}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold text-sm py-2.5 rounded-xl cursor-pointer transition-colors">
                <RotateCcw className="w-4 h-4" /> Restore
              </button>
              <button onClick={() => { permanentDelete(selected.id); setSelected(null) }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 text-sm cursor-pointer transition-colors">
                <Trash2 className="w-4 h-4" /> Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear All Confirm */}
      {confirmClear && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setConfirmClear(false)}>
          <div className="bg-dark-800 border border-white/10 rounded-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="text-white font-heading font-bold text-center mb-2">Clear Entire Trash?</h3>
            <p className="text-slate-500 text-sm text-center mb-6">All {trash.length} items will be permanently deleted. This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmClear(false)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 text-sm cursor-pointer transition-colors">
                Cancel
              </button>
              <button onClick={clearAll}
                className="flex-1 bg-red-600 hover:bg-red-500 text-white font-semibold text-sm py-2.5 rounded-xl cursor-pointer transition-colors">
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
