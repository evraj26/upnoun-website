import { motion } from 'framer-motion'
import { clsx } from 'clsx'

export default function GlassCard({ children, className = '', hover = true, glow = false, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { y: -6, scale: 1.01 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={clsx(
        'glass-card p-6 relative overflow-hidden group',
        hover && 'cursor-pointer',
        glow && 'hover:shadow-glow',
        className
      )}
    >
      {/* Inner shimmer on hover */}
      {hover && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-cyan-500/5" />
        </div>
      )}

      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {children}
    </motion.div>
  )
}
