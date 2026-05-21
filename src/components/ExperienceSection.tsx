import { Briefcase, MapPin, Building2, Calendar, CheckSquare, Globe } from "lucide-react";
import { EXPERIENCES } from "../data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#030712]/40">
      {/* Background radial glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full glow-orb-purple filter blur-[100px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            04 / INDUSTRIAL BACKGROUND
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Practical Software Experience
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-sm leading-relaxed">
            Applying academic theory to actual cross-border developer scenarios to construct reliable products.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-3xl mx-auto space-y-12">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="relative pl-8 sm:pl-10 border-l-2 border-cyan-500/10 hover:border-cyan-500/30 transition-colors duration-500"
            >
              {/* Glowing anchor node */}
              <div className="absolute -left-[14px] top-1 w-[26px] h-[26px] rounded-full bg-[#030712] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.3)] animate-pulse">
                <Briefcase className="w-3 h-3 text-cyan-400" />
              </div>

              {/* Glass container */}
              <div className="glassmorphism p-6 sm:p-8 rounded-2xl border border-white/5 space-y-6 hover:shadow-[0_4px_30px_rgba(6,182,212,0.05)] transition-all group">
                {/* Meta details */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 font-semibold tracking-wider uppercase">
                      Academic Internship
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-1.5 text-sm text-gray-300">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <Building2 className="w-4 h-4 text-cyan-500" />
                        <span>{exp.organization}</span>
                      </div>
                      <div className="hidden sm:block text-gray-600">|</div>
                      <div className="flex items-center gap-1.5 font-mono text-xs text-gray-400">
                        <MapPin className="w-4 h-4 text-rose-500" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Brief Paragraph */}
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                  {exp.description}
                </p>

                {/* Achievements block */}
                {exp.keyAchievements && exp.keyAchievements.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono font-bold text-gray-300 tracking-wider uppercase flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-purple-400" />
                      KEY CONTRIBUTIONS DURING EXPERIENCE:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {exp.keyAchievements.map((ach, i) => (
                        <div
                          key={i}
                          className="flex gap-2.5 p-3 rounded-xl bg-white/2 border border-white/5 items-start hover:border-white/10 transition-colors"
                        >
                          <CheckSquare className="w-3.7 h-3.7 text-cyan-400 shrink-0 mt-0.5" />
                          <p className="text-xs text-gray-400 leading-tight">
                            {ach}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
