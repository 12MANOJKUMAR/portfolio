import React from "react";
import { Link } from "react-scroll";
import { FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa"; 
import { FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { TfiWorld } from "react-icons/tfi";

const Footer = () => {
  return (
    <footer className="bg-[var(--bg)] border-t border-theme mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 text-[var(--muted-text)]">
        {/* Profile Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-theme bg-[var(--card)]">
              <span className="text-xl">💻</span>
            </span>
            <h2 className="text-lg font-semibold text-[var(--text)]">
              Manoj Kumar
            </h2>
          </div>
          <p className="text-sm leading-relaxed">
            Full-stack developer passionate about creating innovative web
            solutions. Specializing in React, Next.js, and modern web
            technologies to bring ideas to life.
          </p>
          <p className="flex items-center gap-1 mt-4 text-sm">
            <span className="text-red-500">❤️</span> Made with passion in India
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold text-[var(--text)] mb-3">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {["about", "projects", "experience", "achievements", "contact"].map(
              (id) => (
                <li key={id} className="flex items-center gap-2">
                  <span className="text-[var(--text)]">•</span>
                  <Link
                    to={id}
                    smooth={true}
                    duration={600}
                    offset={-80}
                    className="hover:text-[var(--text)] cursor-pointer transition"
                  >
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-md font-semibold text-[var(--text)] mb-3">
            Contact Info
          </h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-center gap-2">
              <FiMail className="text-[var(--text)]" size={16} />
              <a
                href="mailto:manojkummmmut@gmail.com"
                className="hover:text-[var(--text)] transition"
              >
                manojkummmmut@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FiMapPin className="text-[var(--text)]" size={16} />
              <span>India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider before Social Media */}
      <div className="max-w-7xl mx-auto px-6">
        <hr className="border-t border-theme mb-4" />
      </div>

      {/* Social Media Links */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-2 text-gray-400">
        <div className="flex space-x-4">
          <a href="https://github.com/12ManojKumar" target="_blank" rel="noopener noreferrer">
            <span className="text-xl">{<FaGithub />}</span>
          </a>
          <a href="https://linkedin.com/in/manoj-kumar-355777262" target="_blank" rel="noopener noreferrer">
            <span className="text-xl">{<FaLinkedin />}</span>
          </a>
          <a href="https://instagram.com/manoj12th" target="_blank" rel="noopener noreferrer">
            <span className="text-xl">{<FaInstagram />}</span>
          </a>
          <a href="https://example.com" target="_blank" rel="noopener noreferrer">
            <span className="text-xl">{<TfiWorld />}</span>
          </a>
          <a href="mailto:manojkummmmut@gmail.com" target="_blank" rel="noopener noreferrer">
            <span className="text-xl">{<IoMdMail/>}</span>
          </a>
        </div>

        {/* Divider before copyright */}
        <div className="w-full md:hidden">
          <hr className="border-t border-theme my-4" />
        </div>

        <p className="text-xs text-center md:text-right">
          &copy; 2025 Manoj Kumar. All rights reserved.
          
        </p>
      </div>
    </footer>
  );
};

export default Footer;
