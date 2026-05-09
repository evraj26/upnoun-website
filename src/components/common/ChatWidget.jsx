import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react'

const quickReplies = [
  'What services do you offer?',
  'How can I get started?',
  'Request a quote',
  'Technical support',
]

const botResponses = {
  'What services do you offer?': 'UpNoun offers comprehensive BPO services including Technical Support, Customer Support, Live Chat, Email Support, Virtual Assistance, AI-Assisted Support, and more. Would you like details on any specific service?',
  'How can I get started?': 'Getting started with UpNoun is easy! Fill out our contact form or schedule a free consultation call. Our team will assess your needs and create a custom solution within 24 hours.',
  'Request a quote': 'I\'d be happy to help with a quote! Please visit our Contact page or share your requirements here. Typical response time is under 2 hours.',
  'Technical support': 'Our 24/7 technical support team handles L1, L2, and L3 support across all major technologies. We support 50+ enterprise platforms. Shall I connect you with a specialist?',
  'default': 'Thank you for reaching out to UpNoun! Our team is available 24/7. For immediate assistance, please call +1 (800) UPNOUN or email hello@upnoun.com. How can I help you today?',
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I\'m UpNoun\'s AI assistant. How can I help you today? 🚀', time: 'now' },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const sendMessage = (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMessages(prev => [...prev, { from: 'user', text: msg, time: 'now' }])
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      const reply = botResponses[msg] || botResponses['default']
      setMessages(prev => [...prev, { from: 'bot', text: reply, time: 'now' }])
    }, 1200)
  }

  return (
    <>
      {/* Trigger button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 shadow-glow flex items-center justify-center cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Ping */}
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-dark-900 animate-pulse" />
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 rounded-2xl overflow-hidden shadow-card"
            style={{ background: 'rgba(5,5,32,0.95)', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-600 to-purple-600">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm font-heading">UpNoun AI Assistant</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    <span className="text-white/70 text-xs">Online · Typically replies instantly</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setMinimized(!minimized)} className="text-white/70 hover:text-white cursor-pointer transition-colors">
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>

            {!minimized && (
              <>
                {/* Messages */}
                <div className="h-72 overflow-y-auto p-4 space-y-3 scroll-smooth">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-2 ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${msg.from === 'bot' ? 'bg-indigo-600/30' : 'bg-purple-600/30'}`}>
                        {msg.from === 'bot' ? <Bot className="w-4 h-4 text-indigo-400" /> : <User className="w-4 h-4 text-purple-400" />}
                      </div>
                      <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${msg.from === 'bot' ? 'bg-white/8 text-slate-200 rounded-tl-sm' : 'bg-indigo-600 text-white rounded-tr-sm'}`}>
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                  {typing && (
                    <div className="flex gap-2 items-center">
                      <div className="w-7 h-7 rounded-full bg-indigo-600/30 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div className="bg-white/8 rounded-2xl rounded-tl-sm px-3 py-2 flex gap-1">
                        {[0, 1, 2].map(i => (
                          <motion.span key={i} className="w-1.5 h-1.5 bg-indigo-400 rounded-full"
                            animate={{ y: [-3, 3, -3] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick replies */}
                <div className="px-4 pb-2 flex flex-wrap gap-2">
                  {quickReplies.map(q => (
                    <button key={q} onClick={() => sendMessage(q)}
                      className="text-xs px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 transition-colors cursor-pointer">
                      {q}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <div className="p-4 pt-2 border-t border-white/10">
                  <form onSubmit={(e) => { e.preventDefault(); sendMessage() }} className="flex gap-2">
                    <input
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 bg-white/8 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                    <button type="submit"
                      className="w-9 h-9 rounded-xl bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center transition-colors cursor-pointer flex-shrink-0">
                      <Send className="w-4 h-4 text-white" />
                    </button>
                  </form>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
