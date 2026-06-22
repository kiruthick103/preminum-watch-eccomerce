import { useState } from "react";

const filters = ["All", "Best Sellers", "New Arrivals", "Under $5K", "Luxury"];

// Watch face SVG generator
const WatchFace = ({ accent = "#C9A84C", dialColor = "#0d0d0d", hourAngle = -60, minAngle = 60 }) => {
  const toXY = (angle, r, cx = 80, cy = 80) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return { x: cx + Math.cos(rad) * r, y: cy + Math.sin(rad) * r };
  };
  const h = toXY(hourAngle * 30, 28);
  const m = toXY(minAngle * 6, 38);
  return (
    <svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg" className="w-full">
      {/* Strap top */}
      <rect x="58" y="4" width="44" height="40" rx="6" fill="#111" stroke="#222" strokeWidth="1"/>
      {[14,24,34].map(y=><line key={y} x1="62" y1={y} x2="98" y2={y} stroke="#1a1a1a" strokeWidth="1"/>)}
      {/* Case */}
      <rect x="20" y="40" width="120" height="120" rx="24" fill={`url(#c${accent.replace('#','')})`}/>
      <rect x="24" y="44" width="112" height="112" rx="20" fill={dialColor} stroke={accent} strokeWidth="0.8" opacity="0.6"/>
      {/* Crown */}
      <rect x="154" y="88" width="10" height="7" rx="3" fill="#333" stroke={accent} strokeWidth="0.7"/>
      {/* Dial */}
      <circle cx="80" cy="100" r="48" fill={`url(#d${accent.replace('#','')})`}/>
      <circle cx="80" cy="100" r="46" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.5"/>
      {/* Markers */}
      {Array.from({length:12}).map((_,i)=>{
        const a = (i*30-90)*Math.PI/180;
        const o=42, n=i%3===0?36:39;
        return <line key={i} x1={80+Math.cos(a)*n} y1={100+Math.sin(a)*n} x2={80+Math.cos(a)*o} y2={100+Math.sin(a)*o} stroke={i%3===0?accent:"#444"} strokeWidth={i%3===0?2:1} strokeLinecap="round"/>;
      })}
      {/* Logo text */}
      <text x="80" y="84" textAnchor="middle" fill={accent} fontSize="6" fontFamily="serif" letterSpacing="2" fontWeight="bold">CHRONOLUX</text>
      {/* Hands */}
      <line x1="80" y1="100" x2={h.x} y2={h.y} stroke="#e8e8e8" strokeWidth="3" strokeLinecap="round"/>
      <line x1="80" y1="100" x2={m.x} y2={m.y} stroke="#e8e8e8" strokeWidth="2" strokeLinecap="round"/>
      <line x1="80" y1="100" x2={toXY(210,42).x} y2={toXY(210,42).y} stroke={accent} strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="80" cy="100" r="3" fill={accent}/>
      <circle cx="80" cy="100" r="1.5" fill="#fff"/>
      {/* Strap bottom */}
      <rect x="58" y="156" width="44" height="40" rx="6" fill="#111" stroke="#222" strokeWidth="1"/>
      {[166,176,186].map(y=><line key={y} x1="62" y1={y} x2="98" y2={y} stroke="#1a1a1a" strokeWidth="1"/>)}
      <rect x="66" y="188" width="28" height="10" rx="2" fill="#222" stroke={accent} strokeWidth="0.7"/>
      <defs>
        <linearGradient id={`c${accent.replace('#','')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent}/>
          <stop offset="50%" stopColor={accent} stopOpacity="0.5"/>
          <stop offset="100%" stopColor={accent}/>
        </linearGradient>
        <radialGradient id={`d${accent.replace('#','')}`} cx="40%" cy="35%">
          <stop offset="0%" stopColor="#222"/>
          <stop offset="100%" stopColor={dialColor}/>
        </radialGradient>
      </defs>
    </svg>
  );
};

const products = [
  { id:1, name:"Lumiere Classique", brand:"Chronolux", price:"$4,250", original:"$5,100", badge:"Best Seller", accent:"#C9A84C", dial:"#0d0d0d", h:-2, m:22, rating:4.9, reviews:128 },
  { id:2, name:"Abyssal Pro 300", brand:"AquaCraft", price:"$2,890", original:null, badge:"New", accent:"#3B9EFF", dial:"#030d18", h:10, m:30, rating:4.8, reviews:94 },
  { id:3, name:"Veloce Chrono RS", brand:"Rapido", price:"$7,600", original:"$8,200", badge:"Sale", accent:"#EF4444", dial:"#0d0505", h:-1, m:15, rating:4.9, reviews:76 },
  { id:4, name:"Nebula GMT", brand:"Stellaire", price:"$3,400", original:null, badge:null, accent:"#A855F7", dial:"#0b0515", h:8, m:45, rating:4.7, reviews:52 },
  { id:5, name:"Heritage Tourbillon", brand:"Maison Vell", price:"$18,500", original:null, badge:"Limited", accent:"#F0D080", dial:"#100e00", h:4, m:18, rating:5.0, reviews:23 },
  { id:6, name:"Arctic Expedition", brand:"NordWatch", price:"$1,990", original:"$2,400", badge:"Sale", accent:"#22D3EE", dial:"#030c10", h:-3, m:50, rating:4.6, reviews:187 },
  { id:7, name:"Obsidian Perpetual", brand:"Noir Atelier", price:"$12,000", original:null, badge:"New", accent:"#888", dial:"#050505", h:9, m:0, rating:4.8, reviews:41 },
  { id:8, name:"Rose Pavé Edition", brand:"Fleur Fine", price:"$6,750", original:"$7,500", badge:"Sale", accent:"#F472B6", dial:"#130610", h:7, m:35, rating:4.9, reviews:63 },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map(i => (
      <svg key={i} className="w-3 h-3" viewBox="0 0 24 24" fill={i <= Math.round(rating) ? "#C9A84C" : "none"} stroke="#C9A84C" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </div>
);

export default function Products() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <section className="py-24 px-6 bg-[#0D0D14]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-3">Handpicked For You</p>
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Featured <span className="bg-gradient-to-r from-[#C9A84C] to-[#F0D080] bg-clip-text text-transparent">Timepieces</span>
            </h2>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-xs tracking-widest uppercase font-medium transition-all ${
                  activeFilter === f
                    ? "bg-[#C9A84C] text-[#0A0A0F]"
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div
              key={product.id}
              className="group relative bg-[#111118] border border-white/5 rounded-2xl overflow-hidden hover:border-white/15 hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
            >
              {/* Badge */}
              {product.badge && (
                <div
                  className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase"
                  style={{
                    background: product.badge === "Sale" ? "#EF4444" : product.badge === "New" ? "#22D3EE" : product.badge === "Limited" ? "#A855F7" : "#C9A84C",
                    color: "#0A0A0F"
                  }}
                >
                  {product.badge}
                </div>
              )}

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/10 hover:border-[#C9A84C]/50 transition-colors"
              >
                <svg className="w-4 h-4" fill={wishlist.includes(product.id) ? "#EF4444" : "none"} viewBox="0 0 24 24" stroke={wishlist.includes(product.id) ? "#EF4444" : "#ffffff80"} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>

              {/* Watch image area */}
              <div
                className="relative h-52 flex items-center justify-center overflow-hidden"
                style={{ background: `radial-gradient(circle at 50% 60%, ${product.accent}10 0%, transparent 70%)` }}
              >
                <div className="w-28 transform group-hover:scale-105 transition-transform duration-500">
                  <WatchFace accent={product.accent} dialColor={product.dial} hourAngle={product.h} minAngle={product.m}/>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <p className="text-xs text-white/30 tracking-widest uppercase mb-1">{product.brand}</p>
                <h3 className="text-white font-bold text-sm mb-3 leading-snug">{product.name}</h3>

                <div className="flex items-center gap-2 mb-4">
                  <StarRating rating={product.rating} />
                  <span className="text-white/30 text-xs">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-white font-black text-lg">{product.price}</span>
                    {product.original && (
                      <span className="text-white/30 text-sm line-through ml-2">{product.original}</span>
                    )}
                  </div>
                  <button
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                    style={{ background: `${product.accent}20`, border: `1px solid ${product.accent}40` }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke={product.accent} strokeWidth="2">
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-12">
          <button className="px-10 py-3.5 border border-[#C9A84C]/40 text-[#C9A84C] text-sm tracking-widest uppercase hover:bg-[#C9A84C] hover:text-[#0A0A0F] transition-all rounded-sm font-bold">
            View All 500+ Timepieces
          </button>
        </div>
      </div>
    </section>
  );
}
