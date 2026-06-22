const categories = [
  {
    title: "Dress Watches",
    count: "124 pieces",
    accent: "#C9A84C",
    bg: "from-[#C9A84C]/15 to-[#C9A84C]/5",
    border: "border-[#C9A84C]/20",
    desc: "Thin profiles for black-tie affairs",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <circle cx="30" cy="30" r="22" fill="none" stroke="#C9A84C" strokeWidth="1.5" opacity="0.4"/>
        <circle cx="30" cy="30" r="18" fill="#1a1209"/>
        <line x1="30" y1="30" x2="30" y2="16" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="30" x2="40" y2="30" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="30" cy="30" r="2" fill="#C9A84C"/>
        <rect x="24" y="4" width="12" height="6" rx="2" fill="#1a1209" stroke="#C9A84C" strokeWidth="1"/>
        <rect x="24" y="50" width="12" height="6" rx="2" fill="#1a1209" stroke="#C9A84C" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    title: "Dive Watches",
    count: "87 pieces",
    accent: "#3B9EFF",
    bg: "from-[#3B9EFF]/15 to-[#3B9EFF]/5",
    border: "border-[#3B9EFF]/20",
    desc: "Built for depth, worn on land",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <circle cx="30" cy="30" r="22" fill="none" stroke="#3B9EFF" strokeWidth="1.5" opacity="0.4"/>
        <circle cx="30" cy="30" r="18" fill="#091a2a"/>
        <circle cx="30" cy="30" r="17" fill="none" stroke="#3B9EFF" strokeWidth="2.5" strokeDasharray="4 2"/>
        <line x1="30" y1="30" x2="22" y2="20" stroke="#3B9EFF" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="30" x2="38" y2="30" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="30" cy="30" r="2.5" fill="#3B9EFF"/>
        <rect x="24" y="4" width="12" height="7" rx="2" fill="#091a2a" stroke="#3B9EFF" strokeWidth="1"/>
        <rect x="24" y="49" width="12" height="7" rx="2" fill="#091a2a" stroke="#3B9EFF" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    title: "Chronographs",
    count: "203 pieces",
    accent: "#EF4444",
    bg: "from-[#EF4444]/15 to-[#EF4444]/5",
    border: "border-[#EF4444]/20",
    desc: "Precision timing, bold presence",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <circle cx="30" cy="30" r="22" fill="none" stroke="#EF4444" strokeWidth="1.5" opacity="0.4"/>
        <circle cx="30" cy="30" r="18" fill="#1a0909"/>
        <line x1="30" y1="30" x2="30" y2="15" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
        <line x1="30" y1="30" x2="42" y2="28" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="30" cy="40" r="5" fill="none" stroke="#EF4444" strokeWidth="1"/>
        <circle cx="20" cy="28" r="4" fill="none" stroke="#666" strokeWidth="1"/>
        <circle cx="30" cy="30" r="2" fill="#EF4444"/>
        <rect x="24" y="3" width="12" height="6" rx="2" fill="#1a0909" stroke="#EF4444" strokeWidth="1"/>
        <rect x="5" y="24" width="6" height="12" rx="2" fill="#1a0909" stroke="#666" strokeWidth="1"/>
        <rect x="5" y="15" width="6" height="10" rx="2" fill="#1a0909" stroke="#666" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    title: "Smart Luxury",
    count: "56 pieces",
    accent: "#A855F7",
    bg: "from-[#A855F7]/15 to-[#A855F7]/5",
    border: "border-[#A855F7]/20",
    desc: "Connected intelligence, refined form",
    icon: (
      <svg viewBox="0 0 60 60" className="w-14 h-14">
        <rect x="14" y="12" width="32" height="36" rx="8" fill="#150920" stroke="#A855F7" strokeWidth="1.5" opacity="0.7"/>
        <rect x="18" y="16" width="24" height="28" rx="4" fill="#1d0f2e"/>
        <circle cx="30" cy="30" r="8" fill="none" stroke="#A855F7" strokeWidth="1" opacity="0.6"/>
        <line x1="30" y1="30" x2="30" y2="24" stroke="#A855F7" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="30" y1="30" x2="35" y2="30" stroke="#fff" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="30" cy="30" r="1.5" fill="#A855F7"/>
        <rect x="23" y="4" width="14" height="8" rx="3" fill="#150920" stroke="#A855F7" strokeWidth="1"/>
        <rect x="23" y="48" width="14" height="8" rx="3" fill="#150920" stroke="#A855F7" strokeWidth="1"/>
        <circle cx="38" cy="22" r="2" fill="#A855F7" opacity="0.7"/>
      </svg>
    ),
  },
];

export default function Categories() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-14">
        <div>
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-3">Browse By Style</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Find Your <br />
            <span className="bg-gradient-to-r from-[#C9A84C] to-[#F0D080] bg-clip-text text-transparent">
              Perfect Match
            </span>
          </h2>
        </div>
        <button className="hidden md:flex items-center gap-2 text-white/40 hover:text-[#C9A84C] text-sm tracking-wider uppercase transition-colors group">
          All Categories
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className={`group relative bg-gradient-to-br ${cat.bg} border ${cat.border} rounded-2xl p-7 cursor-pointer hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] overflow-hidden`}
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 right-0 w-20 h-20 opacity-10 rounded-bl-full"
              style={{ background: cat.accent }}
            />

            <div className="mb-6">{cat.icon}</div>

            <div>
              <h3 className="text-lg font-bold text-white mb-1">{cat.title}</h3>
              <p className="text-white/40 text-sm mb-3">{cat.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-widest uppercase font-medium" style={{ color: cat.accent }}>
                  {cat.count}
                </span>
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center border opacity-50 group-hover:opacity-100 transition-opacity"
                  style={{ borderColor: cat.accent }}
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke={cat.accent} strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
