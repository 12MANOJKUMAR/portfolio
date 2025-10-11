// src/pages/Projects.jsx
import React from "react";
import { FaGithub, FaCode, FaRocket, FaLaptop,FaBookOpen } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
  title: "BookMart",
  description:
    "An online platform for buying and selling books with separate panels for users and admins. Users can browse, search, and purchase books, while admins can manage inventory, orders, and user activity — all within a clean, responsive interface.",
  tech: ["React", "Node.js", "Express", "MongoDB","JWT","Tailwind CSS"],
  codeUrl: "https://github.com/12ManojKumar/bookmart",
  liveUrl: "https://book-store-two-sage.vercel.app/",
  icon: FaBookOpen,
  accent: "text-blue-500",
},

  {
    title: "CineStream",
    description:
      "A full-stack movie streaming application with secure login/signup using Firebase, real-time content from TMDb API, and categorized movie sections like Trending, Top Rated, and Action.",
    tech: ["React", "API", "Tailwind", "Firebase", "Toastify"],
    codeUrl: "https://github.com/12MANOJKUMAR/CineStream",
    liveUrl: "https://netflix-clone-gules-ten-76.vercel.app/",
    icon: FaCode,
    accent: "text-blue-500",
  },
  {
    title: "KBCMate",
    description:
      "A terminal-based quiz game inspired by Kaun Banega Crorepati with timed questions, lifelines (50/50, skip), dynamic scoring, and file handling for loading question sets.",
    tech: ["C Language", "Terminal UI", "File Handling"],
    codeUrl: "https://github.com/12MANOJKUMAR/KBC-CLI",
    liveUrl: "https://kbc-mate.example.com",
    icon: FaRocket,
    accent: "text-purple-500",
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing projects, skills, and experience with smooth animations.",
    tech: ["React", "Framer Motion", "Tailwind CSS", "Vite"],
    codeUrl: "https://github.com/12ManojKumar/portfolio",
    liveUrl: "https://portfolio-livid-beta-68.vercel.app/",
    icon: FaLaptop,
    accent: "text-green-500",
  },
];

const Projects = () => {
  return (
    <section className="max-w-7xl mx-auto py-8 px-6 w-full">
      <h2 className="text-4xl font-bold mb-12 text-center">Recent Projects</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {projects.map((project, idx) => {
          const IconComponent = project.icon;

          return (
            <article
              key={idx}
              className="card-bg border border-theme rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group
             flex flex-col justify-between h-[400px]"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-[var(--border)]/20 group-hover:bg-[var(--border)]/30 transition-all">
                  <IconComponent
                    className={`text-2xl ${project.accent} transition-colors`}
                  />
                </div>
                <h3 className="text-xl font-semibold">{project.title}</h3>
              </div>

              {/* Description */}
              <p className="text-sm muted-text mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg border border-theme text-xs card-bg hover:bg-[var(--border)]/20 hover:scale-[1.05] transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center gap-3">
                {project.codeUrl && (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-theme text-sm font-medium hover:bg-[var(--border)]/20 hover:scale-[1.05] transition-all"
                  >
                    <FaGithub className="text-lg" />
                    <span>Code</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-theme text-sm font-medium hover:bg-[var(--border)]/20 hover:scale-[1.05] transition-all"
                  >
                    <FiExternalLink className="text-lg" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
