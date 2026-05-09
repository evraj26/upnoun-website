import ScrollReveal from '../common/ScrollReveal'

const brands = [
  { name: 'GlobalTech', abbr: 'GT', color: 'bg-blue-600' },
  { name: 'NexaCorp', abbr: 'NC', color: 'bg-purple-600' },
  { name: 'Vertex Solutions', abbr: 'VS', color: 'bg-cyan-600' },
  { name: 'DataPrime', abbr: 'DP', color: 'bg-green-600' },
  { name: 'CloudNine', abbr: 'C9', color: 'bg-sky-600' },
  { name: 'FinServe Pro', abbr: 'FP', color: 'bg-amber-600' },
  { name: 'HealthSys', abbr: 'HS', color: 'bg-red-600' },
  { name: 'RetailMax', abbr: 'RM', color: 'bg-orange-600' },
  { name: 'LogiCore', abbr: 'LC', color: 'bg-teal-600' },
  { name: 'EduWorld', abbr: 'EW', color: 'bg-indigo-600' },
  { name: 'TechVault', abbr: 'TV', color: 'bg-pink-600' },
  { name: 'MediaFlow', abbr: 'MF', color: 'bg-violet-600' },
]

function BrandLogo({ name, abbr, color }) {
  return (
    <div className="flex-shrink-0 flex items-center gap-3 px-5 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 cursor-default min-w-fit">
      <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center text-xs font-extrabold text-white font-heading shadow-sm`}>
        {abbr}
      </div>
      <span className="text-gray-700 font-semibold text-sm whitespace-nowrap">{name}</span>
    </div>
  )
}

export default function TrustedBy() {
  const doubled = [...brands, ...brands]

  return (
    <section className="relative overflow-hidden border-y border-gray-100">

      {/* Top banner image */}
      <div className="relative h-40 sm:h-48 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&q=80&auto=format&fit=crop"
          alt="Enterprise clients trusted by UpNoun"
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-indigo-900/75 to-purple-900/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-blue-200 text-xs uppercase tracking-widest font-semibold mb-2">
            Trusted by Industry Leaders Worldwide
          </p>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-white drop-shadow-md">
            500+ enterprises trust{' '}
            <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              UpNoun
            </span>{' '}
            to power their operations
          </p>
        </div>
      </div>

      {/* Carousels */}
      <div className="bg-slate-50 py-8">
        {/* Row 1 */}
        <div className="relative overflow-hidden mb-4">
          <div className="flex gap-4 animate-marquee hover:[animation-play-state:paused]">
            {doubled.map((b, i) => <BrandLogo key={`r1-${i}`} {...b} />)}
          </div>
        </div>
        {/* Row 2 reverse */}
        <div className="relative overflow-hidden">
          <div className="flex gap-4 animate-marquee-reverse hover:[animation-play-state:paused]">
            {[...doubled].reverse().map((b, i) => <BrandLogo key={`r2-${i}`} {...b} />)}
          </div>
        </div>

        {/* Edge fades */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-50 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none z-10" />
      </div>
    </section>
  )
}
