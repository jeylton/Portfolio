import { ArrowRight, MessageCircle, Github, MapPin, Code, Cpu, Sparkles } from "lucide-react";
import { PERSONAL_INFO, STATS } from "../data";

export default function HeroSection() {
  const whatsappNumber = PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, "");
  const whatsappMessage = encodeURIComponent(
    "Hello Jeriel! I visited your portfolio and I would love to talk about a software development project with you."
  );

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-16 flex flex-col justify-center overflow-hidden"
    >
      {/* Dynamic Futuristic Moving Tech Grid */}
      <div className="absolute inset-0 moving-grid z-0" />

      {/* Radiant Glowing Background Ambiance Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full glow-orb-cyan filter blur-[100px] pointer-events-none z-0 animate-pulse duration-8000" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full glow-orb-purple filter blur-[100px] pointer-events-none z-0 animate-pulse duration-6000" />

      {/* Decorative Particle Elements */}
      <div className="absolute top-[20%] right-[15%] w-2 h-2 rounded-full bg-cyan-400/50 animate-ping duration-2500" />
      <div className="absolute bottom-[30%] left-[10%] w-3 h-3 rounded-full bg-purple-500/30 animate-ping duration-4000" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          {/* Tag Badges */}
          <div className="inline-flex items-center gap-2 p-1.5 pr-4 pl-1.5 self-start bg-cyan-500/10 border border-cyan-400/30 rounded-full text-cyan-300 text-xs font-mono font-medium tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <span className="flex h-5 px-2 items-center justify-center rounded-full bg-cyan-400 text-[#030712] font-extrabold font-sans text-[10px] tracking-widest uppercase animate-pulse">
              AVAILABLE
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Computer Science Graduate · Available immediately
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.12]">
              Sempore Jeriel
              <span className="block gradient-text mt-1 font-sans">
                {PERSONAL_INFO.title}
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
              {PERSONAL_INFO.slogan}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-2">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 hover:scale-[1.02] transition-all duration-300 flex items-center gap-2 group cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 hover:border-white/20 text-white font-bold text-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Me</span>
            </a>

            <a
              href="/CV_Jeriel_Sempore.pdf"
              download
              className="px-6 py-3.5 rounded-xl bg-white/4 hover:bg-white/8 border border-cyan-400/30 hover:border-cyan-400/60 text-cyan-300 font-bold text-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <span>Download CV</span>
            </a>

            {/* Direct WhatsApp Action with glowing green */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400 font-mono text-sm font-bold flex items-center gap-2 shadow-[0_4px_20px_rgba(16,185,129,0.1)] transition-all duration-300 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-400/10" />
              <span>Direct WhatsApp</span>
            </a>
          </div>

          {/* Location / Meta */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-mono text-gray-500 border-t border-white/5 pt-6 mt-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-500" />
              <span>Based in {PERSONAL_INFO.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-purple-500" />
              <span>Dart | Flutter | Full Stack</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-rose-500" />
              <span>Academics @ BIT Burkina</span>
            </div>
          </div>
        </div>

        {/* Right Side Futuristic Code IDE / Mini GUI Mockup */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 rounded-2xl blur-2xl opacity-60 pointer-events-none" />
          
          <div className="relative glassmorphism rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-cyan-950/20 max-w-lg mx-auto">
            {/* Window bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#030712]/40">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] font-mono text-gray-500">
                sempore_jeriel_node.py
              </span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </div>
            </div>

            {/* Code Body */}
            <div className="p-6 font-mono text-xs text-gray-300 space-y-4 overflow-x-auto select-none min-h-[300px] flex flex-col justify-between">
              <div>
                <span className="text-purple-400">import</span> dev_engine
                <br />
                <span className="text-purple-400">from</span> brain <span className="text-purple-400">import</span> computer_science, innovation
                <br /><br />
                <span className="text-blue-400">class</span> <span className="text-cyan-300">SoftwareEngineer</span>:
                <div className="pl-4">
                  def __init__(self):
                  <div className="pl-4 text-gray-400">
                    self.name = <span className="text-amber-200">"Sempore Jeriel"</span>
                    <br />
                    self.location = <span className="text-amber-200">"{PERSONAL_INFO.location}"</span>
                    <br />
                    self.role = <span className="text-amber-200">"Full Stack & Mobile"</span>
                    <br />
                    self.education = <span className="text-amber-200">"BIT CS Degree Candidate"</span>
                  </div>
                  <br />
                  def build_african_solutions(self):
                  <div className="pl-4 text-emerald-400">
                    impacts = [<span className="text-cyan-400">"Transit"</span>, <span className="text-cyan-400">"Health"</span>, <span className="text-cyan-400">"School"</span>]
                    <br />
                    return [dev_engine.compile(tech) for tech in impacts]
                  </div>
                </div>
              </div>

              {/* Console logs */}
              <div className="border-t border-white/5 pt-4 bg-black/20 p-3 rounded-lg mt-2">
                <div className="flex items-center gap-2 text-[10px] text-gray-500">
                  <span className="text-emerald-500">✔</span> Loaded all dart & flutter dependencies
                </div>
                <div className="flex items-center gap-2 text-[10px] text-cyan-400 font-semibold mt-1">
                  <span>▸ Running Sempore's Portfolio Live...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats panel */}
      <div className="max-w-7xl mx-auto px-6 w-full mt-16 md:mt-24 z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-1 rounded-2xl bg-white/1 border border-white/5 backdrop-blur-md">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="p-5 flex flex-col items-center md:items-start text-center md:text-left hover:bg-white/3 rounded-xl transition-all duration-300"
            >
              <div className="text-2xl sm:text-3xl font-display font-black tracking-tight text-white bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs font-mono font-medium text-gray-200 mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[11px] text-gray-500 mt-1 line-clamp-2 leading-tight">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">
          SCROLL TO EXPLORE
        </span>
        <div className="w-5 h-8 rounded-full border border-gray-600 flex justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-cyan-400 animate-scroll" />
        </div>
      </div>

      {/* Scroll animation speed indicator style */}
      <style>{`
        @keyframes scroll-move {
          0% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-scroll {
          animation: scroll-move 1.8s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
}
