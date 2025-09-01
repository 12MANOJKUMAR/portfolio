// src/components/Hero/Hero.jsx
import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope,  FaDownload } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import profilePic from "../../assets/mostprof.jpg"; // ensure this file exists

const techStack = ["React", "Node.js", "Express", "MongoDB", "SQL", "TailWind", "Linux"];

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-center gap-10 h-full">
        <motion.div
          className="flex-1 max-w-xl text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-theme bg-[var(--card)] text-sm">
              <span className="relative inline-block w-2 h-2 rounded-full status-dot">
                <span className="status-ping" />
              </span>
              Available for opportunities
            </span>
          </div>

          <p className="mb-2 text-sm md:text-base">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent drop-shadow-sm">
            Manoj Kumar
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-4 md:mb-6 whitespace-nowrap">
            Full Stack Developer & Programmer
          </h2>
          <p className="mt-2 md:mt-3 mb-6 md:mb-8 muted-text text-sm md:text-base leading-relaxed">
            Passionate about creating real-world solutions, I build digital products that combine clean design with solid development.
          </p>
          

          {/* Tech badges (sticker style) */}
          <ul className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
            {techStack.map((t) => (
              <li key={t} className="text-sm px-4 py-2 rounded-full border-2 border-theme bg-[var(--card)] hover:bg-[var(--theme)] hover:text-white transition-all duration-300 shadow-md hover:shadow-lg">
                {t}
              </li>
            ))}
          </ul>

          <div className="flex gap-4 mt-6 mb-6 text-2xl justify-center md:justify-start">
            <a href="https://linkedin.com/in/manoj-kumar-355777262" target="_blank" rel="noreferrer" className="muted-text hover:text-[var(--text)]">
              <FaLinkedin />
            </a>
            <a href="https://github.com/12ManojKumar" target="_blank" rel="noreferrer" className="muted-text hover:text-[var(--text)]">
              <FaGithub />
            </a>
            <a href="https://instagram.com/manoj12th" target="_blank" rel="noreferrer" className="muted-text hover:text-[var(--text)]">
              <FaInstagram />
            </a>
            <a href="https://leetcode.com/manoj12th" target="_blank" rel="noreferrer" className="muted-text hover:text-[var(--text)]">
              <SiLeetcode />
            </a>
            <a href="mailto:manojkummmmut@gmail.com" className="muted-text hover:text-[var(--text)]">
              <FaEnvelope />
            </a>
          </div>

          <a
            href="https://drive.google.com/file/u/0/d/1oVqww0hnQ0Rx7Oru_Kzv-HD8q7LvSpFJ/view?usp=drivesdk&pli=1"
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 font-medium border border-theme hover:bg-[var(--theme)] hover:text-white hover:scale-102 hover:shadow-md bg-[var(--card)] text-[var(--text)] shadow-sm"
          >
            <FaDownload className="text-base" />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          className="flex-1 flex justify-center md:justify-center mb-10 md:mb-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div
            className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-6 border-theme shadow-lg"
            style={{ boxShadow: "0 0 0 6px var(--card), 0 0 36px rgba(6,182,212,0.3), 0 0 70px rgba(99,102,241,0.24)" }}
          >
            <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
