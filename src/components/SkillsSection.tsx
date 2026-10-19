import { useState } from "react";
import { Smartphone, Server, Database, PenTool, Cpu, Star } from "lucide-react";
import { SKILLS } from "../data";
import { Skill } from "../types";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    { id: "All", label: "All Skills" },
    { id: "Mobile", label: "Mobile Dev", icon: Smartphone },
    { id: "Backend", label: "Backend Dev", icon: Server },
    { id: "Database", label: "Databases", icon: Database },
    { id: "Design", label: "UI/UX Design", icon: PenTool },
    { id: "AI & Tools", label: "AI & Tools", icon: Cpu },
  ];

  const filteredSkills = activeCategory === "All"
    ? SKILLS
    : SKILLS.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Glow effect backdrops */}
      <div className="absolute left-[10%] top-1/4 w-72 h-72 rounded-full glow-orb-cyan filter blur-[90px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            02 / CORE STACK
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            My High-Caliber Technologies
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-sm leading-relaxed">
            Languages, frameworks and tools I use to build complete business applications: backend, databases, mobile and documentation.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4.5 py-2.5 rounded-xl font-mono text-xs font-semibold tracking-wide border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-purple-600 border-transparent text-white shadow-lg shadow-cyan-500/10"
                    : "bg-white/2 border-white/5 text-gray-400 hover:text-white hover:bg-white/5 hover:border-white/10"
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => {
            // Pick a color theme depending on skill category
            let themeColor = "cyan";
            if (skill.category === "Mobile") themeColor = "cyan";
            else if (skill.category === "Backend") themeColor = "purple";
            else if (skill.category === "Database") themeColor = "rose";
            else if (skill.category === "Design") themeColor = "amber";
            else themeColor = "teal";

            return (
              <div
                key={idx}
                className="group relative glassmorphism-interactive p-6 rounded-2xl border border-white/5 overflow-hidden"
              >
                {/* Visual Accent Glow Corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {/* Glowing Category Indicator circle */}
                    <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                      themeColor === "cyan" ? "bg-cyan-500/20 text-cyan-400" :
                      themeColor === "purple" ? "bg-purple-500/20 text-purple-400" :
                      themeColor === "rose" ? "bg-rose-500/20 text-rose-400" :
                      themeColor === "amber" ? "bg-amber-500/20 text-amber-400" :
                      "bg-emerald-500/20 text-emerald-400"
                    }`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    </div>
                    <span className="text-sm font-mono text-gray-400 font-medium">
                      {skill.category}
                    </span>
                  </div>
                  
                  {/* Skill level text badge */}
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono border font-semibold ${
                    themeColor === "cyan" ? "border-cyan-500/20 bg-cyan-500/5 text-cyan-400" :
                    themeColor === "purple" ? "border-purple-500/20 bg-purple-500/5 text-purple-400" :
                    themeColor === "rose" ? "border-rose-500/20 bg-rose-500/5 text-rose-400" :
                    themeColor === "amber" ? "border-amber-500/20 bg-amber-500/5 text-amber-400" :
                    "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                  }`}>
                    {skill.level}% Mastery
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
                  {skill.name}
                </h3>

                {/* Progress bar with glowing trace */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono text-gray-500">
                    <span>Performance Rating</span>
                    <div className="flex items-center gap-0.5">
                      <Star className={`w-3 h-3 fill-current ${
                        skill.level >= 90 ? "text-cyan-400" : "text-gray-600"
                      }`} />
                      <span>{skill.level >= 90 ? "Elite Expert" : "Advanced Pro"}</span>
                    </div>
                  </div>
                  
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px] border border-white/5">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        themeColor === "cyan" ? "bg-gradient-to-r from-cyan-500 to-sky-450" :
                        themeColor === "purple" ? "bg-gradient-to-r from-purple-500 to-indigo-500" :
                        themeColor === "rose" ? "bg-gradient-to-r from-rose-500 to-red-500" :
                        themeColor === "amber" ? "bg-gradient-to-r from-amber-500 to-orange-500" :
                        "bg-gradient-to-r from-emerald-500 to-teal-500"
                      }`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
