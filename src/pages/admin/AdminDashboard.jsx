import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LayoutDashboard, Mail, Briefcase, FileText, LogOut, Users, TrendingUp, MessageSquare, Eye, BarChart3, Activity, Menu, X, Layers, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/common/Logo'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Mail, label: 'Contacts', path: '/admin/contacts' },
  { icon: Briefcase, label: 'Applications', path: '/admin/careers' },
  { icon: Layers, label: 'Job Posts', path: '/admin/jobs' },
  { icon: FileText, label: 'Blog', path: '/admin/blog' },
  { icon: Trash2, label: 'Trash', path: '/admin/trash' },
]



export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogout = () => { logout(); navigate('/admin/login') }

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 240 : 64 }}
        className="fixed top-0 left-0 h-full bg-dark-800/90 backdrop-blur-xl border-r border-white/10 z-40 flex flex-col overflow-hidden"
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 min-h-[72px]">
          {sidebarOpen && <Logo size="sm" />}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer transition-colors flex-shrink-0">
            {sidebarOpen ? <X className="w-4 h-4 text-slate-400" /> : <Menu className="w-4 h-4 text-slate-400" />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(({ icon: Icon, label, path }) => (
            <Link key={path} to={path}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/8 transition-all group">
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{label}</span>}
            </Link>
          ))}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-white/10">
          {sidebarOpen && (
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                A
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-medium truncate">Admin</p>
                <p className="text-slate-500 text-xs truncate">{user?.email || 'admin@upnoun.com'}</p>
              </div>
            </div>
          )}
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all w-full cursor-pointer">
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-60' : 'ml-16'}`}>
        {/* Header */}
        <header className="sticky top-0 z-30 bg-dark-900/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-heading font-bold text-white">Dashboard</h1>
            <p className="text-slate-500 text-xs">Welcome back, Administrator</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-green-400">
            <Activity className="w-4 h-4" />
            All systems operational
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Live Stats */}
          {(() => {
            const contacts = JSON.parse(localStorage.getItem('upnoun_contacts') || '[]')
            const applications = JSON.parse(localStorage.getItem('upnoun_applications') || '[]')
            const trash = JSON.parse(localStorage.getItem('upnoun_trash') || '[]')
            const jobs = JSON.parse(localStorage.getItem('upnoun_jobs_v2') || '[]')
            const cards = [
              { icon: Mail, label: 'Total Contacts', value: contacts.length, sub: `${contacts.filter(c => c.status === 'new').length} new`, color: 'text-indigo-400', bg: 'bg-indigo-500/20', path: '/admin/contacts' },
              { icon: Briefcase, label: 'Applications', value: applications.length, sub: `${applications.filter(a => a.status === 'new').length} new`, color: 'text-purple-400', bg: 'bg-purple-500/20', path: '/admin/careers' },
              { icon: Layers, label: 'Active Job Posts', value: jobs.length, sub: 'open positions', color: 'text-cyan-400', bg: 'bg-cyan-500/20', path: '/admin/jobs' },
              { icon: Trash2, label: 'Trash', value: trash.length, sub: 'pending deletion', color: 'text-red-400', bg: 'bg-red-500/20', path: '/admin/trash' },
            ]
            return (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {cards.map((stat, i) => (
                  <motion.div key={stat.label} onClick={() => navigate(stat.path)}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                    className="glass-card p-5 cursor-pointer hover:border-white/20 hover:bg-white/8 transition-all">
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <p className="text-3xl font-bold text-white font-heading">{stat.value}</p>
                    <p className="text-slate-400 text-sm mt-1">{stat.label}</p>
                    <p className={`text-xs mt-1 ${stat.color}`}>{stat.sub}</p>
                  </motion.div>
                ))}
              </div>
            )
          })()}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Quick actions */}
            <div className="lg:col-span-3 glass-card p-6">
              <h2 className="text-white font-heading font-bold mb-5">Quick Actions</h2>
              <div className="space-y-3">
                {[
                  { icon: Mail, label: 'View All Contacts', path: '/admin/contacts', color: 'text-indigo-400' },
                  { icon: Briefcase, label: 'Review Applications', path: '/admin/careers', color: 'text-purple-400' },
                  { icon: FileText, label: 'Manage Blog Posts', path: '/admin/blog', color: 'text-cyan-400' },
                ].map(({ icon: Icon, label, path, color }) => (
                  <Link key={path} to={path}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                    <Icon className={`w-5 h-5 ${color}`} />
                    <span className="text-slate-300 text-sm">{label}</span>
                  </Link>
                ))}
                <a href="/" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <Eye className="w-5 h-5 text-green-400" />
                  <span className="text-slate-300 text-sm">View Live Website</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
