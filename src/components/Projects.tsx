"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaDownload } from "react-icons/fa";

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  link?: string;
  github?: string;
  apk?: string;
  thumbnail: "medecho" | "astrix" | "shopsphere";
}

const projects: Project[] = [
  {
    title: "MedEcho",
    category: "AI-Powered Healthcare Platform",
    description:
      "AI-powered medical history management platform to securely store medical records, receive medication and appointment reminders, access multilingual and AI insurance assistance, and share emergency medical info via QR code.",
    tech: [],
    github: "https://github.com/abhishek-cmd-sharma/medecho.git",
    thumbnail: "medecho",
  },
  {
    title: "ASTRIX AI",
    category: "Artificial Intelligence / RAG-Based AI Agent",
    description:
      "Intelligent RAG-powered AI assistant enabling document upload and analysis (PDF, DOCX, TXT, MD, CSV, XLSX, PPTX, images), deep research, context-aware memory, and downloadable AI-generated deliverables.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Google Gemini API",
      "Qdrant",
      "Capacitor (Android)",
    ],
    github: "https://github.com/abhishek-cmd-sharma/secureRAG",
    apk: "https://github.com/abhishek-cmd-sharma/secureRAG/releases/download/v1.0.0/astrix.apk",
    thumbnail: "astrix",
  },
  {
    title: "ShopSphere",
    category: "Inventory System",
    description:
      "Inventory management system focused on tracking product expiry, shop-to-shop connectivity for product transfers, and a customer marketplace.",
    tech: ["Web Technologies", "Inventory Management", "Marketplace"],
    link: "https://stock-smart-eta.vercel.app",
    github: "https://github.com/abhishek-cmd-sharma/smartstock",
    thumbnail: "shopsphere",
  },
];

function ProjectThumbnail({ type, idx }: { type: Project["thumbnail"]; idx: number }) {
  if (type === "medecho") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-emerald-950/80 via-gray-900 to-black relative flex items-center justify-center p-6">
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full blur-3xl opacity-45 bg-emerald-500"></div>
        <div className="absolute -left-10 -top-10 w-36 h-36 rounded-full blur-3xl opacity-30 bg-[var(--primary)]"></div>
        <svg
          viewBox="0 0 240 130"
          className="w-full max-w-[230px] h-auto relative z-10 drop-shadow-lg"
          aria-hidden="true"
        >
          <rect x="16" y="14" width="208" height="102" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
          <path
            d="M32 68 H68 L80 42 L94 90 L108 54 L120 68 H148"
            fill="none"
            stroke="#34d399"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="164" y="34" width="42" height="42" rx="8" fill="rgba(52,211,153,0.14)" stroke="#34d399" strokeWidth="1.5" />
          <rect x="172" y="42" width="10" height="10" rx="2" fill="#34d399" />
          <rect x="188" y="42" width="10" height="10" rx="2" fill="#34d399" />
          <rect x="172" y="58" width="10" height="10" rx="2" fill="#34d399" />
          <rect x="188" y="58" width="10" height="10" rx="2" fill="rgba(52,211,153,0.45)" />
          <rect x="32" y="96" width="84" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
          <rect x="164" y="88" width="42" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
        </svg>
      </div>
    );
  }

  if (type === "astrix") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-indigo-950/80 via-gray-900 to-black relative flex items-center justify-center p-6">
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full blur-3xl opacity-45 bg-[var(--secondary)]"></div>
        <div className="absolute -left-10 -top-10 w-36 h-36 rounded-full blur-3xl opacity-35 bg-[var(--primary)]"></div>
        <svg
          viewBox="0 0 240 130"
          className="w-full max-w-[230px] h-auto relative z-10 drop-shadow-lg"
          aria-hidden="true"
        >
          <rect x="16" y="14" width="208" height="102" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
          <circle cx="72" cy="65" r="22" fill="rgba(139,92,246,0.18)" stroke="#a78bfa" strokeWidth="2" />
          <circle cx="72" cy="65" r="8" fill="#a78bfa" />
          <line x1="94" y1="65" x2="132" y2="45" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <line x1="94" y1="65" x2="132" y2="65" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <line x1="94" y1="65" x2="132" y2="85" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
          <rect x="134" y="34" width="68" height="18" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.18)" />
          <rect x="134" y="56" width="68" height="18" rx="6" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" strokeWidth="1.5" />
          <rect x="134" y="78" width="68" height="18" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.18)" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black relative">
      {/* Decorative abstract shape for image replacement */}
      <div
        className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-50 ${
          idx % 2 === 0 ? "bg-[var(--primary)]" : "bg-[var(--secondary)]"
        }`}
      ></div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]">
              Projects
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A selection of my best work, demonstrating my focus on high performance,
            premium aesthetics, and exceptional user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-[2rem] overflow-hidden group relative flex flex-col"
            >
              {/* Project Image / Illustration */}
              <div className="relative h-60 w-full bg-gray-900 overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent z-10"></div>

                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                  <ProjectThumbnail type={project.thumbnail} idx={idx} />
                </div>

                {/* Category badge */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/20">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-8 relative flex flex-col flex-1">
                {/* Glow Effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"></div>

                <h3 className="text-2xl font-bold mb-2 group-hover:text-[var(--primary)] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 line-clamp-3 text-sm leading-relaxed">
                  {project.description}
                </p>

                {project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium text-gray-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {(project.link || project.github || project.apk) && (
                  <div className="flex gap-4 mt-auto">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors"
                      >
                        <span>Live Demo</span>
                        <FaExternalLinkAlt className="text-sm" />
                      </a>
                    )}
                    {project.apk && (
                      <a
                        href={project.apk}
                        download="astrix.apk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
                      >
                        <span>Download APK</span>
                        <FaDownload className="text-sm" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className={
                          project.link || project.apk
                            ? "w-12 h-12 flex items-center justify-center rounded-full glass hover:bg-white/10 transition-colors border border-white/20"
                            : "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full glass hover:bg-white/10 transition-colors border border-white/20 font-semibold"
                        }
                      >
                        <FaGithub className="text-xl" />
                        {!project.link && !project.apk && <span>GitHub</span>}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/abhishek-cmd-sharma"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 rounded-full glass font-semibold border border-white/10 hover:border-white/30 transition-all flex items-center gap-2"
          >
            View More on GitHub <FaExternalLinkAlt className="text-sm" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
