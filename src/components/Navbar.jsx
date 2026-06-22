import { useState } from "react";

const navLinks = ["Collection", "Brands", "Men", "Women", "About"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0F]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#F0D080] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="8" stroke="#0A0A0F" strokeWidth="2"/>
              <path d="M12 7v5l3 3" stroke="#0A0A0F" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-xl font-bold tracking-[0.15em] text-white uppercase">
            Chrono<span className="text-[#C9A84C]">lux</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-sm text-white/60 hover:text-[#C9A84C] tracking-widest uppercase transition-colors duration-200"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-[#C9A84C] transition-colors">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className="w-9 h-9 flex items-center justify-center text-white/60 hover:text-[#C9A84C] transition-colors relative">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#C9A84C] rounded-full"></span>
          </button>
          <button className="ml-2 px-5 py-2 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#0A0A0F] text-sm font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity">
            Login
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-white/70" onClick={() => setOpen(!open)}>
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 18L18 6M6 6l12 12"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0A0A0F] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a key={link} href="#" className="text-sm text-white/60 hover:text-[#C9A84C] tracking-widest uppercase transition-colors">
              {link}
            </a>
          ))}
          <button className="mt-2 px-5 py-2 bg-gradient-to-r from-[#C9A84C] to-[#F0D080] text-[#0A0A0F] text-sm font-bold tracking-widest uppercase rounded-sm">
            Login
          </button>
        </div>
      )}
    </nav>
  );
}
