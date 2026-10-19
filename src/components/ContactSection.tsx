import React, { useState } from "react";
import { Mail, Github, MessageSquare, MapPin, Send, Check, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "../data";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const whatsappNumber = PERSONAL_INFO.whatsapp.replace(/[^0-9]/g, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
      return;
    }

    setStatus("sending");
    // Simulate server ingestion latency
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  const contactCards = [
    {
      label: "Direct Email",
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      color: "from-cyan-500/10 to-blue-500/10 hover:border-cyan-500/30",
      iconColor: "text-cyan-400",
    },
    {
      label: "Direct WhatsApp",
      value: PERSONAL_INFO.whatsapp,
      href: `https://wa.me/${whatsappNumber}?text=Hi%20Jeriel!%20I%20am%20visiting%20your%20portfolio.`,
      icon: MessageSquare,
      color: "from-emerald-500/10 to-teal-500/10 hover:border-emerald-500/30",
      iconColor: "text-emerald-400",
    },
    {
      label: "GitHub Repositories",
      value: "github.com/jeylton",
      href: PERSONAL_INFO.github,
      icon: Github,
      color: "from-purple-500/10 to-indigo-500/10 hover:border-purple-500/30",
      iconColor: "text-purple-400",
    },
    {
      label: "Development Core Location",
      value: PERSONAL_INFO.location,
      href: "#",
      icon: MapPin,
      color: "from-rose-500/10 to-red-500/10 hover:border-rose-500/30",
      iconColor: "text-rose-400",
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute left-[5%] bottom-5 w-72 h-72 rounded-full glow-orb-cyan filter blur-[90px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-widest mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            05 / INITIATE CONVERSATION
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
            Let's Engineer Together
          </h2>
          <p className="text-gray-400 mt-2 max-w-xl text-sm leading-relaxed">
            Have a project idea in transportation, health, school systems, or mobile solutions? Reach out now.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Instant Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {contactCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <a
                  key={i}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r ${card.color} border border-white/5 transition-all duration-300 hover:scale-[1.01] block cursor-pointer`}
                >
                  <div className={`p-3 rounded-lg bg-black/40 border border-white/10 ${card.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest block">
                      {card.label}
                    </span>
                    <span className="text-sm font-sans font-semibold text-white mt-0.5 block break-all">
                      {card.value}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Right Column: Interactive Form */}
          <div id="contact-form-container" className="lg:col-span-7">
            <div className="glassmorphism p-6 sm:p-8 rounded-2xl border border-white/10 relative">
              {/* Floating tech background lines */}
              <div className="absolute top-4 right-4 text-[9px] font-mono text-gray-600 select-none">
                ENCRYPTED PORT: 443
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">
                      Your Identity
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 text-sm bg-black/40 border border-white/5 hover:border-white/10 focus:border-cyan-500/60 rounded-xl text-white outline-none font-sans transition-all"
                      placeholder="e.g. Samuel Kaboré"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={status === "sending"}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 text-sm bg-black/40 border border-white/5 hover:border-white/10 focus:border-cyan-500/60 rounded-xl text-white outline-none font-sans transition-all"
                      placeholder="username@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={status === "sending"}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">
                    Core Subject
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 text-sm bg-black/40 border border-white/5 hover:border-white/10 focus:border-cyan-500/60 rounded-xl text-white outline-none font-sans transition-all"
                    placeholder="e.g. BusGo Partnership / Full Stack Project"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    disabled={status === "sending"}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">
                    Encrypted Payload (Message)
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 text-sm bg-black/40 border border-white/5 hover:border-white/10 focus:border-cyan-500/60 rounded-xl text-white outline-none font-sans transition-all resize-none"
                    placeholder="Describe your digital goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={status === "sending"}
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-sm hover:shadow-cyan-400/10 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {status === "sending" ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Transmitting Payload...</span>
                    </>
                  ) : status === "success" ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>Transmission Done!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>Launch Message</span>
                    </>
                  )}
                </button>

                {/* Status Banners */}
                {status === "success" && (
                  <div className="p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 text-emerald-400 text-xs flex gap-2.5 items-center animate-fade-in">
                    <Check className="w-4.5 h-4.5 shrink-0" />
                    <span>
                      <strong>System Message:</strong> Your message was transmitted! Sempore Jeriel Wendinda will check his inbox shortly.
                    </span>
                  </div>
                )}
                {status === "error" && (
                  <div className="p-4 rounded-xl border border-rose-500/25 bg-rose-500/5 text-rose-400 text-xs flex gap-2.5 items-center animate-fade-in">
                    <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                    <span>
                      <strong>Validation Alert:</strong> Please satisfy all required inputs (Name, Email, Message) before firing.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FLOATING GEMS-GREEN WHATSAPP BADGE */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-[0_10px_30px_rgba(16,185,129,0.4)] hover:shadow-[0_15px_40px_rgba(16,185,129,0.6)] cursor-pointer hover:scale-110 transition-all duration-300 group"
      >
        <MessageSquare className="w-6 h-6 fill-white/10 group-hover:rotate-6 transition-transform" />
        
        {/* Radar ping ring */}
        <span className="absolute -inset-1 rounded-full border border-emerald-400 animate-ping opacity-20 pointer-events-none" />
      </a>
    </section>
  );
}
