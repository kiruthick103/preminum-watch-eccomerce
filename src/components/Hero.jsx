export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-[#C9A84C]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#7B4FBE]/15 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-[#C9A84C]/8 rounded-full blur-[80px]" />
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-16">
        {/* Left Content */}
        <div className="space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-[#C9A84C]/30 rounded-full px-4 py-2">
            <span className="w-2 h-2 bg-[#C9A84C] rounded-full animate-pulse" />
            <span className="text-xs text-[#C9A84C] tracking-[0.2em] uppercase font-medium">
              New 2025 Collection
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tight">
            <span className="block text-white">Time Is</span>
            <span className="block bg-gradient-to-r from-[#C9A84C] via-[#F0D080] to-[#C9A84C] bg-clip-text text-transparent">
              Your Art
            </span>
            <span className="block text-white/30 text-3xl md:text-4xl font-light tracking-widest mt-2">
              WEAR IT WELL
            </span>
          </h1>

          <p className="text-white/50 text-lg leading-relaxed max-w-md">
            Curated from the world's finest ateliers — each piece a testament to mechanical mastery and timeless design.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#0A0A0F] font-bold tracking-widest uppercase text-sm rounded-sm overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(201,168,76,0.4)]">
              <span className="relative z-10">Shop Now</span>
            </button>
            <button className="flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
              <span className="w-12 h-12 rounded-full border border-white/20 group-hover:border-[#C9A84C]/50 flex items-center justify-center transition-colors">
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </span>
              <span className="text-sm tracking-wider uppercase font-medium">Watch Film</span>
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-8 pt-4 border-t border-white/10">
            {[["500+", "Models"], ["12K+", "Clients"], ["40+", "Brands"]].map(([num, label]) => (
              <div key={label}>
                <div className="text-2xl font-black text-[#C9A84C]">{num}</div>
                <div className="text-xs text-white/40 tracking-widest uppercase mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Watch Visual */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-full max-w-sm mx-auto">
            {/* Glow ring */}
            <div className="absolute inset-0 m-auto w-72 h-72 rounded-full bg-gradient-to-br from-[#C9A84C]/20 to-[#7B4FBE]/20 blur-2xl" />

            {/* Watch SVG illustration */}
            <svg viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg" className="relative z-10 w-full drop-shadow-2xl">
              {/* Strap top */}
              <rect x="130" y="10" width="60" height="90" rx="8" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
              <rect x="138" y="14" width="44" height="82" rx="5" fill="#111" />
              {[30,50,70].map(y => <line key={y} x1="138" y1={y} x2="182" y2={y} stroke="#222" strokeWidth="1"/>)}

              {/* Watch body */}
              <rect x="60" y="95" width="200" height="230" rx="40" fill="url(#bodyGrad)" />
              <rect x="65" y="100" width="190" height="220" rx="36" fill="#111" stroke="url(#goldStroke)" strokeWidth="1.5"/>

              {/* Crown / buttons */}
              <rect x="257" y="150" width="18" height="10" rx="4" fill="#333" stroke="#C9A84C" strokeWidth="0.8"/>
              <rect x="257" y="175" width="18" height="10" rx="4" fill="#333" stroke="#C9A84C" strokeWidth="0.8"/>

              {/* Dial */}
              <circle cx="160" cy="210" r="80" fill="url(#dialGrad)" />
              <circle cx="160" cy="210" r="78" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.5"/>

              {/* Hour markers */}
              {Array.from({length: 12}).map((_, i) => {
                const angle = (i * 30 - 90) * (Math.PI / 180);
                const outer = 68, inner = i % 3 === 0 ? 60 : 63;
                return (
                  <line
                    key={i}
                    x1={160 + Math.cos(angle) * inner}
                    y1={210 + Math.sin(angle) * inner}
                    x2={160 + Math.cos(angle) * outer}
                    y2={210 + Math.sin(angle) * outer}
                    stroke={i % 3 === 0 ? "#C9A84C" : "#666"}
                    strokeWidth={i % 3 === 0 ? 2.5 : 1}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Subdial */}
              <circle cx="160" cy="248" r="14" fill="none" stroke="#333" strokeWidth="1"/>
              <circle cx="160" cy="248" r="12" fill="#0d0d0d"/>
              {[0,90,180,270].map(a => {
                const rad = a * Math.PI/180;
                return <line key={a} x1={160 + Math.cos(rad)*9} y1={248+Math.sin(rad)*9} x2={160+Math.cos(rad)*11} y2={248+Math.sin(rad)*11} stroke="#555" strokeWidth="1"/>;
              })}

              {/* Brand text */}
              <text x="160" y="185" textAnchor="middle" fill="#C9A84C" fontSize="9" fontFamily="serif" letterSpacing="4" fontWeight="bold">CHRONOLUX</text>
              <text x="160" y="197" textAnchor="middle" fill="#555" fontSize="6" fontFamily="serif" letterSpacing="2">SWISS MADE</text>

              {/* Hands */}
              {/* Hour hand */}
              <line x1="160" y1="210" x2="148" y2="170" stroke="#E8E8E8" strokeWidth="4" strokeLinecap="round"/>
              {/* Minute hand */}
              <line x1="160" y1="210" x2="195" y2="158" stroke="#E8E8E8" strokeWidth="3" strokeLinecap="round"/>
              {/* Second hand */}
              <line x1="160" y1="210" x2="155" y2="155" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="160" y1="210" x2="162" y2="230" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round"/>
              {/* Center dot */}
              <circle cx="160" cy="210" r="4" fill="#C9A84C"/>
              <circle cx="160" cy="210" r="2" fill="#fff"/>

              {/* Strap bottom */}
              <rect x="130" y="320" width="60" height="90" rx="8" fill="#1a1a1a" stroke="#333" strokeWidth="1"/>
              <rect x="138" y="324" width="44" height="82" rx="5" fill="#111"/>
              {[340,360,380].map(y => <line key={y} x1="138" y1={y} x2="182" y2={y} stroke="#222" strokeWidth="1"/>)}
              {/* Buckle */}
              <rect x="146" y="390" width="28" height="14" rx="3" fill="#333" stroke="#C9A84C" strokeWidth="0.8"/>
              <line x1="153" y1="390" x2="153" y2="404" stroke="#C9A84C" strokeWidth="1"/>

              {/* Defs */}
              <defs>
                <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#C9A84C"/>
                  <stop offset="50%" stopColor="#8B6914"/>
                  <stop offset="100%" stopColor="#C9A84C"/>
                </linearGradient>
                <linearGradient id="dialGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1a1a1a"/>
                  <stop offset="100%" stopColor="#0d0d0d"/>
                </linearGradient>
                <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F0D080"/>
                  <stop offset="100%" stopColor="#8B6914"/>
                </linearGradient>
              </defs>
            </svg>

            {/* Floating tags */}
            <div className="absolute top-8 -right-4 bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 shadow-xl">
              <div className="text-xs text-white/40 tracking-wider">Caliber</div>
              <div className="text-sm font-bold text-[#C9A84C]">ETA 2824-2</div>
            </div>
            <div className="absolute bottom-16 -left-4 bg-[#1a1a1a] border border-[#C9A84C]/20 rounded-xl px-4 py-3 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
                <div className="text-xs text-white/60">Water Resistant</div>
              </div>
              <div className="text-sm font-bold text-white mt-0.5">100m / 330ft</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
