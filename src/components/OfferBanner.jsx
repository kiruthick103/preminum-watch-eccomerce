import { useState, useEffect } from "react";

function useCountdown(targetHours = 47) {
  const [time, setTime] = useState({ h: targetHours, m: 59, s: 59 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

const Digit = ({ val, label }) => (
  <div className="flex flex-col items-center">
    <div className="bg-[#0A0A0F]/60 border border-[#C9A84C]/30 rounded-lg w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
      <span className="text-2xl md:text-3xl font-black text-[#C9A84C] tabular-nums">
        {String(val).padStart(2, "0")}
      </span>
    </div>
    <span className="text-white/40 text-xs tracking-widest uppercase mt-1.5">{label}</span>
  </div>
);

export default function OfferBanner() {
  const time = useCountdown(47);

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #1a0e00 0%, #0A0A0F 40%, #12001a 100%)",
        }}
      />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 0px, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#C9A84C]/8 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left: Watch showcase */}
          <div className="relative w-full max-w-xs flex-shrink-0">
            <div className="absolute inset-0 bg-[#C9A84C]/10 rounded-full blur-3xl" />
            <svg viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg" className="relative z-10 w-full drop-shadow-2xl">
              {/* Band top */}
              <rect x="80" y="8" width="60" height="55" rx="8" fill="#1c1006" stroke="#C9A84C" strokeWidth="0.8" strokeOpacity="0.4"/>
              {[20,32,44].map(y=><line key={y} x1="84" y1={y} x2="136" y2={y} stroke="#2a1c08" strokeWidth="1"/>)}
              {/* Bezel */}
              <rect x="25" y="58" width="170" height="184" rx="32" fill="url(#offerGold)"/>
              <rect x="30" y="63" width="160" height="174" rx="28" fill="#0a0a0a" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6"/>
              {/* Crown */}
              <rect x="193" y="120" width="16" height="8" rx="3.5" fill="#2a1c08" stroke="#C9A84C" strokeWidth="1"/>
              {/* Dial */}
              <circle cx="110" cy="150" r="68" fill="url(#offerDial)"/>
              <circle cx="110" cy="150" r="66" fill="none" stroke="#C9A84C" strokeWidth="0.6" opacity="0.4"/>
              {/* Second track */}
              <circle cx="110" cy="150" r="58" fill="none" stroke="#C9A84C" strokeWidth="0.3" opacity="0.2" strokeDasharray="3 3"/>
              {/* Hour markers */}
              {Array.from({length:12}).map((_,i)=>{
                const a=(i*30-90)*Math.PI/180;
                const o=60, n=i%3===0?52:55;
                return <line key={i} x1={110+Math.cos(a)*n} y1={150+Math.sin(a)*n} x2={110+Math.cos(a)*o} y2={150+Math.sin(a)*o} stroke={i%3===0?"#C9A84C":"#555"} strokeWidth={i%3===0?2.5:1} strokeLinecap="round"/>;
              })}
              {/* Text */}
              <text x="110" y="126" textAnchor="middle" fill="#C9A84C" fontSize="7" fontFamily="serif" letterSpacing="3" fontWeight="bold">CHRONOLUX</text>
              <text x="110" y="137" textAnchor="middle" fill="#555" fontSize="5" fontFamily="serif" letterSpacing="2">TOURBILLON</text>
              {/* Subdials */}
              <circle cx="110" cy="172" r="12" fill="none" stroke="#2a2a2a" strokeWidth="1.2"/>
              <circle cx="78" cy="150" r="10" fill="none" stroke="#2a2a2a" strokeWidth="1"/>
              <circle cx="142" cy="150" r="10" fill="none" stroke="#2a2a2a" strokeWidth="1"/>
              {/* Hands */}
              <line x1="110" y1="150" x2="96" y2="110" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
              <line x1="110" y1="150" x2="142" y2="132" stroke="#eee" strokeWidth="3" strokeLinecap="round"/>
              <line x1="110" y1="150" x2="105" y2="100" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="110" y1="150" x2="113" y2="170" stroke="#C9A84C" strokeWidth="1.5"/>
              <circle cx="110" cy="150" r="4" fill="#C9A84C"/>
              <circle cx="110" cy="150" r="2" fill="#fff"/>
              {/* Band bottom */}
              <rect x="80" y="237" width="60" height="55" rx="8" fill="#1c1006" stroke="#C9A84C" strokeWidth="0.8" strokeOpacity="0.4"/>
              {[249,261,273].map(y=><line key={y} x1="84" y1={y} x2="136" y2={y} stroke="#2a1c08" strokeWidth="1"/>)}
              <rect x="90" y="282" width="40" height="10" rx="2.5" fill="#2a1c08" stroke="#C9A84C" strokeWidth="0.8"/>
              <defs>
                <linearGradient id="offerGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F0D080"/>
                  <stop offset="50%" stopColor="#8B6914"/>
                  <stop offset="100%" stopColor="#F0D080"/>
                </linearGradient>
                <radialGradient id="offerDial" cx="35%" cy="30%">
                  <stop offset="0%" stopColor="#1a1a1a"/>
                  <stop offset="100%" stopColor="#050505"/>
                </radialGradient>
              </defs>
            </svg>

            {/* Floating badge */}
            <div className="absolute -top-2 -right-4 bg-[#EF4444] text-white rounded-xl px-4 py-2 font-black text-xl shadow-xl transform rotate-3">
              -20%
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#C9A84C]/10 border border-[#C9A84C]/30 rounded-full px-4 py-2 mb-6">
              <svg className="w-3.5 h-3.5 text-[#C9A84C]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="text-xs text-[#C9A84C] tracking-[0.2em] uppercase font-medium">Flash Sale — Ending Soon</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">
              Summer Prestige <br />
              <span className="bg-gradient-to-r from-[#C9A84C] to-[#F0D080] bg-clip-text text-transparent">
                Event 2025
              </span>
            </h2>

            <p className="text-white/50 text-lg mb-8 max-w-md mx-auto lg:mx-0">
              Exclusive savings on over 200 certified timepieces. Once gone, these prices never return.
            </p>

            {/* Countdown */}
            <div className="flex items-center gap-3 justify-center lg:justify-start mb-8">
              <Digit val={time.h} label="Hours" />
              <span className="text-[#C9A84C] text-3xl font-black mt-[-18px]">:</span>
              <Digit val={time.m} label="Mins" />
              <span className="text-[#C9A84C] text-3xl font-black mt-[-18px]">:</span>
              <Digit val={time.s} label="Secs" />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#0A0A0F] font-black tracking-widest uppercase text-sm rounded-sm hover:shadow-[0_0_40px_rgba(201,168,76,0.4)] transition-shadow">
                Claim Offer Now
              </button>
              <button className="px-8 py-4 border border-white/20 text-white text-sm tracking-widest uppercase font-medium hover:border-[#C9A84C]/50 transition-colors rounded-sm">
                View All Deals
              </button>
            </div>

            {/* Perks */}
            <div className="flex flex-wrap gap-6 mt-8 justify-center lg:justify-start">
              {["Free Shipping", "2-Year Warranty", "Authenticity Cert", "Easy Returns"].map(perk => (
                <div key={perk} className="flex items-center gap-2 text-white/40 text-sm">
                  <svg className="w-4 h-4 text-[#C9A84C] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 13l4 4L19 7"/>
                  </svg>
                  {perk}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
