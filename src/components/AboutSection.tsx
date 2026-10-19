import { GraduationCap, MapPin, Milestone, BookOpen, Layers, Award } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function AboutSection() {
  const milestones = [
    {
      year: "2023",
      title: "Majoring in Computer Science",
      location: "Burkina Institute of Technology (BIT)",
      description: "Began specialized, intensive CS program focused on modern software patterns, database designs, and mathematics.",
      icon: GraduationCap,
    },
    {
      year: "2024",
      title: "Mobile Architecture & App Deployment",
      location: "Koudougou, Burkina Faso",
      description: "Mastered Dart & Flutter. Architected and rolled out prototypes like 'BusGo' and tailored student utilities.",
      icon: Layers,
    },
    {
      year: "2025",
      title: "Ghana Software Development Internship",
      location: "University for Development Studies (Ghana)",
      description: "Collaborated under Computer Science academic researchers, optimizing analytics pipelines and designing data charts.",
      icon: Award,
    },
    {
      year: "2026",
      title: "Bachelor's Degree & Software Engineering",
      location: "BIT / Burkina",
      description: "Completed my Bachelor's in Computer Science, delivered final-year project Dica Clinic and now seeking a software engineering role (Java, Python/Django, PostgreSQL).",
      icon: BookOpen,
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#030712]/40">
      {/* Background neon blur orb */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full glow-orb-purple filter blur-[80px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            01 / WHO I AM
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Cultivating Tech Innovation
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-sm">
            Bridging state-of-the-art mobile tools with solid backends to power sustainable African tech growth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Avatar & Biography */}
          <div className="lg:col-span-6 space-y-8">
            <div className="relative group max-w-sm mx-auto lg:mx-0">
              {/* Profile Wrapper Frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
              
              <div className="relative aspect-square rounded-2xl bg-[#0c0e18] border border-white/10 p-4 shadow-2xl overflow-hidden">
                {/* Visual Guidelines: 1:1 image tag with referrer policy */}
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl grayscale-20 group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-102"
                />
                
                {/* HUD Overlay brackets */}
                <div className="absolute top-6 left-6 w-5 h-5 border-t-2 border-l-2 border-cyan-400" />
                <div className="absolute top-6 right-6 w-5 h-5 border-t-2 border-r-2 border-cyan-400" />
                <div className="absolute bottom-6 left-6 w-5 h-5 border-b-2 border-l-2 border-cyan-400" />
                <div className="absolute bottom-6 right-6 w-5 h-5 border-b-2 border-r-2 border-cyan-400" />
                
                {/* Overlay Text info badge */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/75 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-mono whitespace-nowrap text-cyan-300">
                  SYSTEM READY: jeylton_node_v1.0
                </div>
              </div>
            </div>

            {/* Academic profile highlight CARD */}
            <div className="glassmorphism p-6 rounded-2xl border border-white/5 space-y-4">
              <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                Current Education State
              </h3>
              <div className="space-y-1 bg-black/20 p-4 rounded-xl border border-white/5">
                <p className="text-sm font-semibold text-white">
                  {PERSONAL_INFO.education.degree}
                </p>
                <p className="text-xs text-gray-400">
                  {PERSONAL_INFO.education.institution}
                </p>
                <p className="text-[11px] font-mono text-cyan-400/80">
                  Timeline: {PERSONAL_INFO.education.period}
                </p>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {PERSONAL_INFO.bio}
              </p>
            </div>
          </div>

          {/* Right Column: Academic & Technical Milestones timeline */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg font-display font-bold text-white flex items-center gap-2 mb-2">
              <Milestone className="w-5 h-5 text-purple-400" />
              Evolutionary Path
            </h3>

            <div className="relative border-l border-white/5 pl-6 ml-3 space-y-8 py-2">
              {milestones.map((milestone, idx) => {
                const IconComponent = milestone.icon;
                return (
                  <div key={idx} className="relative group/item">
                    {/* Glowing node point */}
                    <div className="absolute -left-[35px] top-1 w-4.5 h-4.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center p-[1px] group-hover/item:scale-110 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                      <div className="w-full h-full bg-[#030712] rounded-full flex items-center justify-center">
                        <IconComponent className="w-2.5 h-2.5 text-cyan-400" />
                      </div>
                    </div>

                    {/* Milestone card inside glassmorphic layout */}
                    <div className="glassmorphism-interactive p-5 rounded-xl border border-white/5 relative">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-display font-bold text-white group-hover/item:text-cyan-300 transition-colors">
                          {milestone.title}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300">
                          {milestone.year}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400 mb-2">
                        <MapPin className="w-3.5 h-3.5 text-rose-400" />
                        <span>{milestone.location}</span>
                      </div>

                      <p className="text-xs text-gray-400 leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
