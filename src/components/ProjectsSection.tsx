import { useState } from "react";
import { FolderGit2, ArrowUpRight, Github, ExternalLink, Cpu, X, CheckCircle, Smartphone } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Helper styles to inject styled abstract previews instead of empty gaps
  const projectStyles: Record<string, { bgGrad: string; accentColor: string; shadowColor: string }> = {
    busgo: {
      bgGrad: "from-cyan-950 via-slate-900 to-black",
      accentColor: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
      shadowColor: "shadow-cyan-500/5",
    },
    "med-platform": {
      bgGrad: "from-emerald-950 via-slate-900 to-black",
      accentColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      shadowColor: "shadow-emerald-500/5",
    },
    "school-system": {
      bgGrad: "from-purple-950 via-slate-900 to-black",
      accentColor: "text-purple-400 border-purple-500/30 bg-purple-500/10",
      shadowColor: "shadow-purple-500/5",
    },
    "smart-cafeteria": {
      bgGrad: "from-amber-950 via-slate-900 to-black",
      accentColor: "text-amber-400 border-amber-500/30 bg-amber-500/10",
      shadowColor: "shadow-amber-500/5",
    },
    "vr-medical": {
      bgGrad: "from-blue-950 via-slate-900 to-black",
      accentColor: "text-pink-400 border-pink-500/30 bg-pink-500/10",
      shadowColor: "shadow-pink-500/5",
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#030712]/50">
      {/* Background neon elements */}
      <div className="absolute right-[5%] bottom-1/4 w-96 h-96 rounded-full glow-orb-cyan filter blur-[120px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            03 / PORTFOLIO WORKS
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Pioneering African Digital Solutions
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-sm">
            Discover a gallery of advanced full-stack systems, secure cross-platform mobile tools, and research simulators.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => {
            const visual = projectStyles[project.id] || {
              bgGrad: "from-slate-900 via-slate-950 to-black",
              accentColor: "text-cyan-400 border-cyan-500/25 bg-cyan-500/10",
              shadowColor: "shadow-white/5",
            };

            return (
              <div
                key={project.id}
                className={`group flex flex-col justify-between h-full bg-gradient-to-b ${visual.bgGrad} border border-white/5 rounded-2xl overflow-hidden shadow-2xl ${visual.shadowColor} hover:border-white/10 transition-all duration-300 relative`}
              >
                {/* Visual Header Graphic / Simulated Mockup Screen */}
                <div className="aspect-[4/3] w-full relative overflow-hidden bg-black/40 flex flex-col justify-between p-6 border-b border-white/5 group-hover:bg-black/20 transition-colors">
                  {/* Decorative dot grid */}
                  <div className="absolute inset-0 moving-grid opacity-20 pointer-events-none" />

                  <div className="flex justify-between items-start z-10">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border font-semibold tracking-wide ${visual.accentColor}`}>
                      {project.status}
                    </span>
                    <FolderGit2 className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                  </div>

                  {/* Abstract stylized Tech HUD preview */}
                  <div className="flex flex-col gap-1.5 z-10 mt-auto">
                    <span className="text-[10px] font-mono tracking-wider text-cyan-400/80 uppercase">
                      BUILD SCHEMATIC //
                    </span>
                    <h3 className="text-xl font-display font-extrabold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                      {project.title.split(" — ")[0]}
                    </h3>
                  </div>

                  {/* Absolute visual device mock layout lines in background */}
                  <div className="absolute bottom-[-20px] right-[-20px] w-48 h-32 rounded-xl bg-white/3 border border-white/10 p-3 rotate-[-12deg] transform group-hover:rotate-[-6deg] group-hover:translate-y-[-5px] transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.4)] flex flex-col justify-between">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    </div>
                    <div className="h-1 w-24 bg-white/10 rounded" />
                    <div className="h-6 w-full bg-cyan-500/10 border border-cyan-500/20 rounded-md flex items-center justify-center">
                      <span className="text-[7px] font-mono text-cyan-400">ACTIVE CLIENT NODE</span>
                    </div>
                  </div>
                </div>

                {/* Info and content */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div className="space-y-4">
                    <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white/3 border border-white/5 text-[10px] font-mono text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded-md bg-white/3 border border-white/5 text-[10px] font-mono text-cyan-400">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Interactive Action footer */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono font-bold text-cyan-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Deep Specs</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 px-2.5 rounded hover:bg-white/5 transition-colors text-gray-500 hover:text-white flex items-center gap-1.5 font-mono text-[11px]"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* IMMERSIVE HOVER BLUEPRINT SPECIFICATION MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/95 backdrop-blur-xl transition-all duration-300">
          <div className="relative w-full max-w-2xl bg-[#090b14] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/5 animate-scale-in">
            {/* Modal Heading & Closer */}
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-white/5 bg-black/45">
              <div className="flex items-center gap-2">
                <Cpu className="w-4.5 h-4.5 text-cyan-400 animate-spin duration-3000" />
                <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">
                  ACTIVE DEPLOYED SCHEMATIC SPECIFICATION
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg bg-white/2 hover:bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 font-semibold uppercase tracking-wider">
                    {selectedProject.status}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    Repo: GitHub - jeylton
                  </span>
                </div>
                <h3 className="text-2xl font-display font-extrabold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  {selectedProject.description}
                </p>
              </div>

              {/* Highlighting Key Features */}
              {selectedProject.features && selectedProject.features.length > 0 && (
                <div className="space-y-3 bg-white/1 p-5 rounded-xl border border-white/5">
                  <h4 className="text-xs font-mono font-bold text-gray-300 tracking-wider uppercase">
                    SYSTEM KEY FUNCTIONALITIES //
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.features.map((feat, idx) => (
                      <li key={idx} className="flex gap-2 text-xs text-gray-400">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Grid */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold text-gray-300 tracking-wider uppercase">
                  INVOLVED TECHNOLOGIES:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 font-mono text-xs rounded-xl bg-cyan-500/5 text-cyan-400 border border-cyan-500/10 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom links */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5 font-mono text-xs">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4.5 py-2.5 rounded-xl bg-white/3 hover:bg-white/5 text-white font-bold flex items-center gap-2 border border-white/5 hover:border-white/10 cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  <span>Explore Repository</span>
                </a>

                <a
                  href={`https://wa.me/22670187090?text=Hi%20Jeriel!%20I%20saw%20your%20project%20${encodeURIComponent(selectedProject.title.split(" — ")[0])}%20and%20would%20love%20to%20see%20a%20demo.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 font-bold text-white flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/10"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Request Full Demo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulated style hooks for scale animation */}
      <style>{`
        @keyframes scaleIn {
          0% { transform: scale(0.95); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}
