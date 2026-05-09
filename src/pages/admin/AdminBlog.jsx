import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Briefcase, FileText, LayoutDashboard, LogOut, Plus, Edit, Trash2, Search, Layers } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/common/Logo'
import toast from 'react-hot-toast'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Mail, label: 'Contacts', path: '/admin/contacts' },
  { icon: Briefcase, label: 'Applications', path: '/admin/careers' },
  { icon: Layers, label: 'Job Posts', path: '/admin/jobs' },
  { icon: FileText, label: 'Blog', path: '/admin/blog', active: true },
  { icon: Trash2, label: 'Trash', path: '/admin/trash' },
]

const demoPosts = [
  { _id: '1', title: 'How AI is Redefining BPO in 2025', category: 'AI & Technology', author: 'Priya Sharma', status: 'published', createdAt: new Date().toISOString(), views: 1247 },
  { _id: '2', title: 'The True Cost of In-House Support vs. Outsourcing', category: 'Business Strategy', author: 'Marcus Webb', status: 'published', createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), views: 982 },
  { _id: '3', title: 'CSAT to 95%+: A Playbook for Enterprise Support Teams', category: 'Customer Experience', author: 'Alexander Reid', status: 'draft', createdAt: new Date(Date.now() - 86400000 * 10).toISOString(), views: 0 },
]

export default function AdminBlog() {
  const [posts, setPosts] = useState(demoPosts)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', category: '', content: '' })
  const { logout } = useAuth()
  const navigate = useNavigate()

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  const handleCreate = (e) => {
    e.preventDefault()
    const newPost = { _id: Date.now().toString(), ...form, author: 'Admin', status: 'draft', createdAt: new Date().toISOString(), views: 0 }
    setPosts([newPost, ...posts])
    setShowForm(false)
    setForm({ title: '', category: '', content: '' })
    toast.success('Post created successfully!')
  }

  const deletePost = (id) => {
    setPosts(posts.filter(p => p._id !== id))
    toast.success('Post deleted.')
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
            <h1 className="text-xl font-heading font-bold text-white">Blog Management</h1>
            <p className="text-slate-500 text-xs">{posts.length} posts</p>
          </div>
          <button onClick={() => setShowForm(true)} className="btn-primary py-2 px-4 text-sm">
            <Plus className="w-4 h-4" /> New Post
          </button>
        </header>

        <div className="p-6">
          <div className="flex gap-3 mb-5">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search posts..."
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
            </div>
          </div>

          <div className="glass-card overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-white/10">
                <tr>
                  {['Title', 'Category', 'Author', 'Status', 'Views', 'Date', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs text-slate-500 font-semibold uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(p => (
                  <tr key={p._id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white text-sm font-medium max-w-xs truncate">{p.title}</td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{p.category}</td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{p.author}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full border ${p.status === 'published' ? 'text-green-400 bg-green-400/10 border-green-400/20' : 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400 text-sm">{p.views.toLocaleString()}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 flex gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer" aria-label="Edit post">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => deletePost(p._id)} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors cursor-pointer" aria-label="Delete post">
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

      {/* New post modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="glass-card p-8 w-full max-w-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-heading font-bold text-xl">New Blog Post</h2>
              <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-white cursor-pointer">✕</button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Title *</label>
                <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                  placeholder="Post title"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Category</label>
                <input value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                  placeholder="e.g. AI & Technology"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1.5 block">Content</label>
                <textarea rows={6} value={form.content} onChange={e => setForm({...form, content: e.target.value})}
                  placeholder="Write your post content..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none" />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1 justify-center py-3 text-sm">Save as Draft</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 justify-center py-3 text-sm">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
