const brands = [
  { name: "Rolex", tagline: "Est. 1905" },
  { name: "Patek", tagline: "Since 1839" },
  { name: "Omega", tagline: "Est. 1848" },
  { name: "Cartier", tagline: "Est. 1847" },
  { name: "TAG Heuer", tagline: "Est. 1860" },
  { name: "IWC", tagline: "Est. 1868" },
  { name: "Breitling", tagline: "Est. 1884" },
  { name: "Audemars", tagline: "Est. 1875" },
];

export default function Brands() {
  return (
    <section className="border-y border-white/5 bg-[#0D0D14] py-12 overflow-hidden">
      <div className="mb-6 text-center">
        <p className="text-xs text-white/30 tracking-[0.3em] uppercase">Authorized Retailer For</p>
      </div>

      {/* Marquee wrapper */}
      <div className="relative">
        <div className="flex gap-0 animate-marquee whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="inline-flex items-center gap-3 px-10 border-r border-white/5 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A84C]/20 to-[#C9A84C]/5 border border-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C] text-xs font-bold">
                {brand.name[0]}
              </div>
              <div>
                <div className="text-white/70 group-hover:text-[#C9A84C] transition-colors font-semibold tracking-wider text-sm uppercase">
                  {brand.name}
                </div>
                <div className="text-white/25 text-xs tracking-widest">{brand.tagline}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0D0D14] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0D0D14] to-transparent pointer-events-none" />
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
