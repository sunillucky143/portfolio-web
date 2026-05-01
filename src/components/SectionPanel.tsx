"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile, skills, projects, experience, education } from "@/data/portfolio";

interface SectionPanelProps {
  activeSection: string | null;
  onClose: () => void;
}

export default function SectionPanel({ activeSection, onClose }: SectionPanelProps) {
  return (
    <AnimatePresence>
      {activeSection && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-30 w-full max-w-xl bg-[var(--pcb-dark)]/95 border-l border-[var(--pcb-green-light)] overflow-y-auto"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[var(--pcb-dark)] border-b border-[var(--pcb-green-light)]">
              <h2 className="text-lg font-bold font-[family-name:var(--font-mono)] text-[var(--copper)]">
                {getSectionTitle(activeSection)}
              </h2>
              <button
                onClick={onClose}
                className="text-[var(--text-dim)] hover:text-[var(--foreground)] font-[family-name:var(--font-mono)] text-sm px-3 py-1 border border-[var(--pcb-green-light)] rounded hover:border-[var(--copper)] transition-colors"
              >
                [ESC]
              </button>
            </div>

            <div className="p-6">
              {activeSection === "cpu" && <AboutSection />}
              {activeSection === "ram" && <SkillsSection />}
              {activeSection === "pcie" && <ProjectsSection />}
              {activeSection === "chipset" && <ExperienceSection />}
              {activeSection === "ethernet" && <ContactSection />}
              {activeSection === "bios" && <EducationSection />}
              {activeSection === "usb" && <SocialSection />}
              {activeSection === "wifi" && <HackerSection />}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function getSectionTitle(id: string): string {
  const titles: Record<string, string> = {
    cpu: "// CPU |ABOUT ME",
    ram: "// RAM |SKILLS",
    pcie: "// PCIe |PROJECTS",
    chipset: "// CHIPSET |EXPERIENCE",
    ethernet: "// ETH |CONTACT",
    bios: "// BIOS |EDUCATION",
    usb: "// USB |SOCIAL",
    wifi: "// WiFi |HACKER LAB",
  };
  return titles[id] || "";
}

function AboutSection() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-[var(--foreground)]">{profile.name}</h3>
          <p className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm">{profile.title}</p>
          <p className="text-[var(--electric-blue)] font-[family-name:var(--font-mono)] text-xs mt-1">{profile.tagline}</p>
        </div>
      </div>

      <p className="text-[var(--solder-silver)] text-sm leading-relaxed">{profile.summary}</p>

      <div>
        <h4 className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm mb-2">// INTERESTS</h4>
        <div className="flex flex-wrap gap-2">
          {profile.interests.map((interest) => (
            <span key={interest} className="px-3 py-1 text-xs font-[family-name:var(--font-mono)] bg-[var(--pcb-green)]/50 text-[var(--electric-blue)] border border-[var(--pcb-green-light)] rounded">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillsSection() {
  return (
    <div className="space-y-6">
      {skills.map((domain) => (
        <div key={domain.name} className="border border-[var(--pcb-green-light)] rounded-lg p-4">
          <h4 className="font-[family-name:var(--font-mono)] text-sm mb-3" style={{ color: domain.color }}>
            // {domain.name.toUpperCase()}
          </h4>
          <div className="flex flex-wrap gap-2">
            {domain.items.map((item) => (
              <span
                key={item}
                className="px-2 py-1 text-xs font-[family-name:var(--font-mono)] text-[var(--solder-silver)] bg-[var(--background)] border border-[var(--pcb-green-light)]/50 rounded transition-colors hover:border-[var(--copper)] hover:text-[var(--copper)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm mb-3">// FEATURED |PCIe x16</h4>
        <div className="space-y-4">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[var(--text-dim)] font-[family-name:var(--font-mono)] text-sm mb-3">// MORE |M.2 / Mini PCIe</h4>
        <div className="space-y-3">
          {secondary.map((project) => (
            <ProjectCard key={project.slug} project={project} compact />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, compact }: { project: (typeof projects)[number]; compact?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = !!project.longDescription;

  return (
    <div
      className={`border rounded-lg component-hover cursor-pointer transition-all ${compact ? "p-3" : "p-4"} ${expanded ? "border-[var(--copper)] bg-[var(--pcb-green)]/10" : "border-[var(--pcb-green-light)]"}`}
      onClick={() => hasMore && setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between gap-2">
        <h5 className={`font-bold text-[var(--foreground)] ${compact ? "text-sm" : ""}`}>
          {project.name}
          {project.private && (
            <span className="ml-2 text-xs text-[var(--alert-red)] font-[family-name:var(--font-mono)]">[PRIVATE]</span>
          )}
        </h5>
        <div className="flex items-center gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-xs text-[var(--text-dim)] hover:text-[var(--electric-blue)] font-[family-name:var(--font-mono)]">
              [src]
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-xs text-[var(--text-dim)] hover:text-[var(--electric-blue)] font-[family-name:var(--font-mono)]">
              [live]
            </a>
          )}
          {hasMore && (
            <span className={`text-xs font-[family-name:var(--font-mono)] transition-transform inline-block ${expanded ? "text-[var(--copper)]" : "text-[var(--text-dim)]"}`}>
              {expanded ? "[-]" : "[+]"}
            </span>
          )}
        </div>
      </div>

      <p className={`text-[var(--solder-silver)] mt-1 ${compact ? "text-xs" : "text-sm"}`}>{project.description}</p>

      <AnimatePresence>
        {expanded && project.longDescription && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-[var(--pcb-green-light)]/30">
              <p className="text-[var(--solder-silver)] text-sm leading-relaxed">{project.longDescription}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap gap-1 mt-2">
        {project.tech.map((t) => (
          <span key={t} className="px-1.5 py-0.5 text-[10px] font-[family-name:var(--font-mono)] text-[var(--electric-blue)] bg-[var(--pcb-green)]/30 rounded">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function ExperienceSection() {
  return (
    <div className="space-y-6">
      {experience.map((exp, i) => (
        <div key={i} className="relative pl-6 border-l-2 border-[var(--copper)]/30">
          <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-[var(--copper)]" />
          <div className="border border-[var(--pcb-green-light)] rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div>
                <h5 className="font-bold text-[var(--foreground)]">{exp.company}</h5>
                <p className="text-[var(--copper)] text-sm font-[family-name:var(--font-mono)]">{exp.role}</p>
              </div>
              <span className="text-xs text-[var(--text-dim)] font-[family-name:var(--font-mono)] whitespace-nowrap">{exp.period}</span>
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1">{exp.location}</p>

            <ul className="mt-3 space-y-1">
              {exp.highlights.map((h, j) => (
                <li key={j} className="text-sm text-[var(--solder-silver)] flex items-start gap-2">
                  <span className="text-[var(--electric-blue)] mt-1 text-xs">&#x25B8;</span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1 mt-3">
              {exp.tech.slice(0, 6).map((t) => (
                <span key={t} className="px-1.5 py-0.5 text-[10px] font-[family-name:var(--font-mono)] text-[var(--electric-blue-dim)] bg-[var(--pcb-green)]/20 rounded">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactSection() {
  return (
    <div className="space-y-6">
      <div className="border border-[var(--pcb-green-light)] rounded-lg p-4 font-[family-name:var(--font-mono)] text-sm">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[var(--text-dim)]">EMAIL:</span>
            <a href={`mailto:${profile.email}`} className="text-[var(--electric-blue)] hover:text-[var(--copper)] transition-colors">
              {profile.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[var(--text-dim)]">PHONE:</span>
            <span className="text-[var(--foreground)]">{profile.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[var(--text-dim)]">GITHUB:</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-[var(--electric-blue)] hover:text-[var(--copper)] transition-colors">
              sunillucky143
            </a>
          </div>
        </div>
      </div>

      <div className="border border-[var(--copper)]/30 rounded-lg p-4">
        <p className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm mb-4">// SEND A SIGNAL</p>
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-[var(--background)] border border-[var(--pcb-green-light)] rounded px-3 py-2 text-sm text-[var(--foreground)] font-[family-name:var(--font-mono)] focus:border-[var(--copper)] outline-none transition-colors"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-[var(--background)] border border-[var(--pcb-green-light)] rounded px-3 py-2 text-sm text-[var(--foreground)] font-[family-name:var(--font-mono)] focus:border-[var(--copper)] outline-none transition-colors"
          />
          <textarea
            placeholder="Message"
            rows={4}
            className="w-full bg-[var(--background)] border border-[var(--pcb-green-light)] rounded px-3 py-2 text-sm text-[var(--foreground)] font-[family-name:var(--font-mono)] focus:border-[var(--copper)] outline-none transition-colors resize-none"
          />
          <button className="w-full py-2 bg-[var(--copper)] text-[var(--pcb-dark)] font-[family-name:var(--font-mono)] font-bold rounded hover:bg-[var(--copper-light)] transition-colors text-sm">
            TRANSMIT
          </button>
        </form>
      </div>
    </div>
  );
}

function EducationSection() {
  return (
    <div className="space-y-6">
      <div className="border border-[var(--pcb-green-light)] rounded-lg p-4">
        <h5 className="font-bold text-[var(--foreground)]">{education.degree}</h5>
        <p className="text-[var(--copper)] text-sm font-[family-name:var(--font-mono)]">{education.university}</p>
        <p className="text-xs text-[var(--text-dim)]">{education.location} | {education.period}</p>
      </div>

      <div>
        <h4 className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm mb-3">// CERTIFICATIONS</h4>
        <div className="space-y-2">
          {education.certifications.map((cert) => (
            <div key={cert} className="flex items-center gap-2 p-3 border border-[var(--pcb-green-light)] rounded-lg">
              <span className="text-[var(--electric-blue)]">&#x2713;</span>
              <span className="text-sm text-[var(--foreground)]">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SocialSection() {
  const links = [
    { name: "GitHub", url: profile.github, handle: "sunillucky143" },
    { name: "LinkedIn", url: profile.linkedin, handle: "Sunil Gundala" },
    { name: "Email", url: `mailto:${profile.email}`, handle: profile.email },
  ];

  return (
    <div className="space-y-3">
      <p className="text-[var(--text-dim)] font-[family-name:var(--font-mono)] text-sm mb-4">// UNIVERSAL CONNECTORS</p>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-4 border border-[var(--pcb-green-light)] rounded-lg component-hover"
        >
          <span className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm">{link.name}</span>
          <span className="text-[var(--electric-blue)] font-[family-name:var(--font-mono)] text-sm">{link.handle}</span>
        </a>
      ))}
    </div>
  );
}

function HackerSection() {
  return (
    <div className="space-y-6">
      <div className="border border-[var(--alert-red)]/30 rounded-lg p-4">
        <h4 className="text-[var(--alert-red)] font-[family-name:var(--font-mono)] text-sm mb-2">// ETHICAL HACKER MODE</h4>
        <p className="text-[var(--solder-silver)] text-sm">
          Passionate about cybersecurity, penetration testing, and understanding systems at every layer.
          From network protocols to hardware interfaces, I believe understanding how things break makes you build them better.
        </p>
      </div>

      <div className="border border-[var(--copper)]/30 rounded-lg p-4">
        <h4 className="text-[var(--copper)] font-[family-name:var(--font-mono)] text-sm mb-2">// HARDWARE HACKER</h4>
        <p className="text-[var(--solder-silver)] text-sm">
          PCB design, embedded systems, IoT security, and hardware reverse engineering.
          The intersection of software and hardware is where the most interesting problems live.
        </p>
      </div>

      <div className="border border-[var(--pcb-green-light)] rounded-lg p-4">
        <h4 className="text-[var(--electric-blue)] font-[family-name:var(--font-mono)] text-sm mb-3">// AREAS OF INTEREST</h4>
        <div className="grid grid-cols-2 gap-2">
          {[
            "Penetration Testing",
            "Network Security",
            "Hardware Hacking",
            "PCB Design",
            "IoT Security",
            "Reverse Engineering",
            "CTF Competitions",
            "Firmware Analysis",
            "Social Engineering",
            "OSINT",
          ].map((area) => (
            <div key={area} className="flex items-center gap-2 text-xs font-[family-name:var(--font-mono)] text-[var(--solder-silver)]">
              <span className="text-[var(--alert-red)]">&#x25B8;</span>
              {area}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
