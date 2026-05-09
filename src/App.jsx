import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LoadingScreen from './components/common/LoadingScreen'
import MouseGlow from './components/common/MouseGlow'
import ChatWidget from './components/common/ChatWidget'
import ParticleBackground from './components/common/ParticleBackground'
import { AuthProvider } from './context/AuthContext'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import TechSupport from './pages/TechSupport'
import BPOSolutions from './pages/BPOSolutions'
import Industries from './pages/Industries'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Testimonials from './pages/Testimonials'
import CaseStudies from './pages/CaseStudies'
import Blog from './pages/Blog'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import CustomerSupport from './pages/CustomerSupport'
import AIAssistedSupport from './pages/AIAssistedSupport'
import VirtualAssistance from './pages/VirtualAssistance'
import CloudSupport from './pages/CloudSupport'
import LiveChatSupport from './pages/LiveChatSupport'
import EmailSupport from './pages/EmailSupport'
import DataEntry from './pages/DataEntry'
import CRMManagement from './pages/CRMManagement'
import CookiePolicy from './pages/CookiePolicy'
import SLAAgreement from './pages/SLAAgreement'
import GDPRCompliance from './pages/GDPRCompliance'
import BlogPost from './pages/BlogPost'
import CaseStudyDetail from './pages/CaseStudyDetail'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminContacts from './pages/admin/AdminContacts'
import AdminCareers from './pages/admin/AdminCareers'
import AdminJobs from './pages/admin/AdminJobs'
import AdminTrash from './pages/admin/AdminTrash'
import AdminBlog from './pages/admin/AdminBlog'
import ProtectedRoute from './components/common/ProtectedRoute'
import ScrollToTop from './components/common/ScrollToTop'

const adminPaths = ['/admin', '/admin/contacts', '/admin/careers', '/admin/jobs', '/admin/blog', '/admin/trash']

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const isAdmin = adminPaths.some(p => location.pathname.startsWith(p))

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <LoadingScreen />

  return (
    <AuthProvider>
      <div className="relative min-h-screen bg-dark-900 text-slate-100">
        {!isAdmin && <ParticleBackground />}
        {!isAdmin && <MouseGlow />}
        {!isAdmin && <Navbar />}

        <ScrollToTop />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/tech-support" element={<TechSupport />} />
            <Route path="/bpo-solutions" element={<BPOSolutions />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/customer-support" element={<CustomerSupport />} />
            <Route path="/ai-support" element={<AIAssistedSupport />} />
            <Route path="/virtual-assistance" element={<VirtualAssistance />} />
            <Route path="/cloud-support" element={<CloudSupport />} />
            <Route path="/live-chat" element={<LiveChatSupport />} />
            <Route path="/email-support" element={<EmailSupport />} />
            <Route path="/data-entry" element={<DataEntry />} />
            <Route path="/crm-management" element={<CRMManagement />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/sla-agreement" element={<SLAAgreement />} />
            <Route path="/gdpr-compliance" element={<GDPRCompliance />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/contacts" element={<ProtectedRoute><AdminContacts /></ProtectedRoute>} />
            <Route path="/admin/careers" element={<ProtectedRoute><AdminCareers /></ProtectedRoute>} />
            <Route path="/admin/jobs" element={<ProtectedRoute><AdminJobs /></ProtectedRoute>} />
            <Route path="/admin/trash" element={<ProtectedRoute><AdminTrash /></ProtectedRoute>} />
            <Route path="/admin/blog" element={<ProtectedRoute><AdminBlog /></ProtectedRoute>} />
          </Routes>
        </AnimatePresence>

        {!isAdmin && <Footer />}
        {!isAdmin && <ChatWidget />}
      </div>
    </AuthProvider>
  )
}
