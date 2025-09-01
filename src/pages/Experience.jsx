// src/components/Experience/Experience.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaLaptopCode, FaProjectDiagram } from "react-icons/fa";

const experiences = [
  {
    title: "React Developer Intern",
    company: "InstaprepsAI Technology",
    duration: "June 2025 - Present",
    description:
      "Developed responsive web applications using React, Node.js, and MongoDB. Implemented REST APIs and optimized performance.",
    icon: <FaLaptopCode className="text-3xl theme-dark:text-cyan-400" />,
    skills: ["React", "Node.js", "MongoDB", "REST API"],
  },
  {
    title: "Content Strategist",
    company: "MMMUTRESO",
    duration: "Jun 2023 - Dec 2024",
    description:
      "Designed and executed content strategies to improve engagement and reach. Managed editorial planning, optimized content for SEO, and collaborated with teams to enhance brand communication.",
    icon: <FaBriefcase className="text-3xl theme-dark:text-yellow-400" />,
    skills: ["Content Writing", "SEO", "Marketing Strategy", "Communication"],
  },
  {
    title: "Editorial Lead",
    company: "CSSE MMMUT",
    duration: "Mar 2023 - May 2025",
    description:
      "Directed editorial activities and led a team of 10 students to manage content creation, review, and publication. Ensured quality standards, streamlined workflows, and coordinated with stakeholders for timely delivery.",
    icon: <FaProjectDiagram className="text-3xl theme-dark:text-green-400" />,
    skills: ["Content Strategy", "Editing", "Leadership", "Team Management"],
  },
];

const Experience = () => {
  return (
    <section className="relative w-full px-6 py-16 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center theme-dark:text-white">
          Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative bg-[var(--card)] theme-dark:backdrop-blur-md border border-[var(--border)] 
              rounded-xl p-6 shadow-lg hover:shadow-2xl hover:bg-[var(--border)]/20 
              theme-dark:hover:bg-[var(--border)]/40 transition-all duration-300 cursor-pointer group 
              flex flex-col justify-between h-[420px]" // 🔹 adjusted height
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-2">
                <div
                  className="p-3 rounded-full bg-[var(--bg)] theme-dark:bg-[var(--bg)] shadow-md 
                  group-hover:shadow-lg transition-shadow duration-300"
                >
                  {exp.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold theme-dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-sm theme-dark:text-gray-300">
                    {exp.company}
                  </p>
                </div>
              </div>

              {/* Duration */}
              <p className="text-xs mb-2 theme-dark:text-gray-400">
                {exp.duration}
              </p>

              {/* Description */}
              <p className="text-sm leading-snug theme-dark:text-gray-300 flex-grow mb-2">
                {exp.description}
              </p>

              {/* Skills moved UP */}
              <div className="flex flex-wrap gap-2 mb-10">
                {exp.skills.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg border border-theme text-xs card-bg hover:bg-[var(--border)]/20 hover:scale-[1.05] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-auto">
                <a
                  href="/path/to/offer-letter.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-lg border border-theme text-sm card-bg hover:bg-[var(--border)]/20 transition-all"
                >
                  Offer Letter
                </a>
                <a
                  href="/path/to/supporting-document.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-lg border border-theme text-sm card-bg hover:bg-[var(--border)]/20 transition-all"
                >
                  Supporting Document
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
