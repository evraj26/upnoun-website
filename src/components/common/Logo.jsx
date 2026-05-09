import { motion } from 'framer-motion'

export default function Logo({ size = 'md', animated = true }) {
  const sizes = {
    sm: { svg: 30, name: 'text-base',  sub: false },
    md: { svg: 38, name: 'text-xl',    sub: true  },
    lg: { svg: 52, name: 'text-3xl',   sub: true  },
  }
  const s = sizes[size]

  return (
    <div className="flex items-center gap-2.5">
      <motion.svg
        width={s.svg} height={s.svg} viewBox="0 0 38 38"
        fill="none" xmlns="http://www.w3.org/2000/svg"
        whileHover={animated ? { scale: 1.06 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        <defs>
          <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#818cf8" />
            <stop offset="50%"  stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id="lg2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <filter id="lglow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Hexagon bg */}
        <path d="M19 2L34 10.5V27.5L19 36L4 27.5V10.5L19 2Z"
          fill="url(#lg1)" opacity="0.12" />

        {/* Hexagon border */}
        <path d="M19 2L34 10.5V27.5L19 36L4 27.5V10.5L19 2Z"
          stroke="url(#lg1)" strokeWidth="0.8" fill="none" opacity="0.4" />

        {/* Up arrow — the core mark */}
        <motion.path
          d="M11 25V15.5L19 7.5L27 15.5V25"
          stroke="url(#lg1)" strokeWidth="2.8"
          strokeLinecap="round" strokeLinejoin="round"
          fill="none" filter="url(#lglow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: 'easeInOut', delay: 0.2 }}
        />

        {/* Base bar */}
        <motion.path
          d="M13 25H25"
          stroke="url(#lg2)" strokeWidth="2.8"
          strokeLinecap="round" filter="url(#lglow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, ease: 'easeInOut', delay: 1 }}
        />

        {/* Center dot */}
        <motion.circle
          cx="19" cy="19" r="2.2"
          fill="url(#lg2)" filter="url(#lglow)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.35, delay: 1.3 }}
        />

        {/* Dashed orbit */}
        <motion.circle
          cx="19" cy="19" r="15"
          stroke="url(#lg1)" strokeWidth="0.5"
          strokeDasharray="3.5 3.5" fill="none" opacity="0.35"
          animate={animated ? { rotate: 360 } : {}}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '19px 19px' }}
        />
      </motion.svg>

      <div className="flex flex-col leading-none gap-[2px]">
        <span className={`${s.name} font-extrabold tracking-tight`}
          style={{
            background: 'linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #22d3ee 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
          UpNoun
        </span>
        {s.sub && (
          <span className="text-[8px] font-semibold tracking-[0.22em] uppercase"
            style={{
              background: 'linear-gradient(90deg, #818cf8, #22d3ee)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
            Global Solutions
          </span>
        )}
      </div>
    </div>
  )
}
