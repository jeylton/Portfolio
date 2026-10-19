/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-250">
      {/* Sleek Floating Navigation Menu */}
      <Navbar />

      {/* Primary Visual Framework */}
      <main className="relative">
        {/* Spectacular Landing Section */}
        <HeroSection />

        {/* Biographic Details and Timeline */}
        <AboutSection />

        {/* Interactive Skills Categorizer */}
        <SkillsSection />

        {/* Dynamic Project Showroom Grid */}
        <ProjectsSection />

        {/* International Academic Internship */}
        <ExperienceSection />

        {/* Modern Contact Form & Fast Enquiries */}
        <ContactSection />
      </main>

      {/* Persistent Copyright & Brand Footer */}
      <Footer />
    </div>
  );
}

