import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('upnoun_token')
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      if (token === 'demo-token-upnoun-admin') {
        setUser({ _id: 'demo', name: 'Devraj', email: 'devraj@upnoun.com', role: 'admin' })
        setLoading(false)
      } else {
        axios.get('/api/auth/me')
          .then(res => setUser(res.data.user))
          .catch(() => { localStorage.removeItem('upnoun_token'); delete axios.defaults.headers.common['Authorization'] })
          .finally(() => setLoading(false))
      }
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    // Demo credentials (works without backend)
    if (email === 'devraj@upnoun.com' && password === 'devraj1212') {
      const demoUser = { _id: 'demo', name: 'Devraj', email, role: 'admin' }
      const demoToken = 'demo-token-upnoun-admin'
      localStorage.setItem('upnoun_token', demoToken)
      axios.defaults.headers.common['Authorization'] = `Bearer ${demoToken}`
      setUser(demoUser)
      return demoUser
    }
    // Real API login
    const res = await axios.post('/api/auth/login', { email, password })
    const { token, user } = res.data
    localStorage.setItem('upnoun_token', token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser(user)
    return user
  }

  const logout = () => {
    localStorage.removeItem('upnoun_token')
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
