import { useState, useEffect } from "react";
import { Menu, X, Terminal, Cpu, MessageSquare } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-4 bg-[#030712]/80 backdrop-blur-md border-b border-cyan-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white group"
        >
          <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1px] group-hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <div className="w-full h-full bg-[#030712] rounded-[7px] flex items-center justify-center">
              <Cpu className="w-4.5 h-4.5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent font-medium tracking-wide">
            JERIEL<span className="text-cyan-400 font-extrabold font-mono">.DEV</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-1.5 p-1 bg-white/3 border border-white/5 rounded-full backdrop-blur-sm">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-1.5 text-sm text-gray-400 rounded-full font-medium hover:text-white hover:bg-white/5 transition-all duration-200 relative group"
            >
              {item.label}
              <span className="absolute bottom-1 left-12 right-12 h-[2px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full"></span>
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`https://wa.me/${PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-semibold text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.05)]"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>CONNECT LIVE</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-400 hover:text-white p-2 focus:outline-none"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-auto left-0 right-0 px-6 py-6 mt-2 ml-4 mr-4 rounded-2xl bg-[#080b16] border border-white/8 shadow-2xl backdrop-blur-xl animate-fade-in">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-2.5 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                {item.label}
              </a>
            ))}
            <hr className="border-white/5 my-2" />
            <a
              href={`https://wa.me/${PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
