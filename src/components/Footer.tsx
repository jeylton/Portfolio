import { Cpu, Github, Mail, Globe, ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#02050e] border-t border-white/5 py-12 overflow-hidden">
      {/* Absolute faint moving tech mesh background */}
      <div className="absolute inset-0 moving-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding & Designation */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <div className="flex items-center gap-2 text-white font-display font-bold">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="tracking-wider">JERIEL SEMPORE - INGENIUR DEV</span>
          </div>
          <p className="text-xs text-gray-500 font-mono">
            Burkina Institute of Technology Candidate • 2026
          </p>
        </div>

        {/* Minimal Link Blocks */}
        <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400 font-mono">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition-colors">Stack</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors">Solutions</a>
          <a href="#experience" className="hover:text-cyan-400 transition-colors">Timeline</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>

        {/* Custom Actions: Email / Github + Return to start */}
        <div className="flex items-center gap-4.5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-white/2 hover:bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="p-2 bg-white/2 hover:bg-white/5 border border-white/5 hover:border-white/10 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 hover:border-cyan-500/40 text-cyan-400 transition-all cursor-pointer flex items-center justify-center animate-pulse"
            title="Return to start"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center mt-8 pt-6 border-t border-white/3 text-[10px] text-gray-650 font-mono">
        &copy; {new Date().getFullYear()} Sempore Jeriel Wendinda. Built in Koudougou, Burkina Faso. Deployed Worldwide.
      </div>
    </footer>
  );
}
