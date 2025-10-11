// src/pages/Skills.jsx
import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaLinux,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiMongodb,
  SiJira,
  SiSlack } from "react-icons/si";

const skills = [
  { name: "HTML", category: "Frontend", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", category: "Frontend", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", category: "Frontend", icon: <FaJs className="text-yellow-400" /> },
  { name: "React", category: "Frontend", icon: <FaReact className="text-sky-400" /> },
  { name: "Tailwind CSS", category: "Frontend", icon: <SiTailwindcss className="text-sky-500" /> },
  { name: "Bootstrap", category: "Frontend", icon: <SiBootstrap className="text-purple-600" /> },

  { name: "Node.js", category: "Backend", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express", category: "Backend", icon: <SiExpress className="text-gray-400" /> },

  { name: "MongoDB", category: "Database", icon: <SiMongodb className="text-green-400" /> },
  { name: "SQL", category: "Database", icon: <FaDatabase className="text-yellow-500" /> },

  { name: "Linux", category: "DevOps", icon: <FaLinux className="text-gray-300" /> },
  { name: "Git", category: "DevOps", icon: <FaGitAlt className="text-red-500" /> },
  { name: "GitHub", category: "DevOps", icon: <FaGithub className="text-gray-200" /> },
  { name: "Jira", category: "DevOps", icon: <SiJira  className="text-gray-200" /> },
  { name: "Slack", category: "DevOps", icon: <SiSlack className="text-gray-200" /> },
];

const Skills = () => {
  return (
    <section className="max-w-6xl mx-auto py-16 px-6">
      <h2 className="text-4xl font-bold mb-10 text-center
                     bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400
                     dark:from-cyan-400 dark:via-purple-500 dark:to-blue-400
                     bg-clip-text text-transparent transition-colors duration-500">
        My Skills
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
            className="    card-bg border border-theme rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group"
          >
            <div className="flex justify-center items-center mb-2 text-2xl">
              {skill.icon}
            </div>
            <div className="text-sm font-semibold  flex justify-center items-center">{skill.name}</div>
            <p className="text-[10px]  mt-1 flex justify-center items-center">{skill.category}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
