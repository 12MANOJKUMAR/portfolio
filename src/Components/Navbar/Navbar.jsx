// src/components/Navbar/Navbar.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

const NAV_ITEMS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Navbar = ({ isDark, onToggleTheme }) => {
  const NAVBAR_HEIGHT = 80;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBgClass = scrolled
    ? "bg-[var(--bg)]/85 backdrop-blur-md border-b border-theme"
    : "bg-transparent border-b border-transparent";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors ${navBgClass}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* MK Logo */}
        <Link
          to="hero"
          smooth={true}
          duration={600}
          offset={-NAVBAR_HEIGHT}
          className="flex items-center gap-2 cursor-pointer select-none"
        >
          <span
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-theme bg-[var(--card)]"
            style={{
              boxShadow:
                "0 0 20px rgba(6,182,212,0.18), 0 0 28px rgba(99,102,241,0.14)",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="mkGrad"
                  x1="0"
                  y1="0"
                  x2="64"
                  y2="64"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
                <filter
                  id="mkGlow"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feDropShadow
                    dx="0"
                    dy="0"
                    stdDeviation="2"
                    floodColor="#06b6d4"
                    floodOpacity="0.35"
                  />
                  <feDropShadow
                    dx="0"
                    dy="0"
                    stdDeviation="3"
                    floodColor="#6366f1"
                    floodOpacity="0.25"
                  />
                </filter>
              </defs>
              <path
                d="M10 48V16L24 32L38 16V48"
                stroke="url(#mkGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#mkGlow)"
              />
              <path
                d="M54 48L38 32L54 16"
                stroke="url(#mkGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#mkGlow)"
              />
            </svg>
          </span>
          <span className="font-semibold tracking-wide">Portfolio</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <Link
                to={item.id}
                spy={true}
                smooth={true}
                duration={600}
                offset={-NAVBAR_HEIGHT}
                activeClass="nav-active"
                className="px-3 py-2 rounded-full cursor-pointer text-[var(--muted-text)] hover:text-[var(--text)] hover:bg-[var(--card)] transition"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={onToggleTheme}
              className="ml-2 p-2 rounded-full border border-theme text-[var(--muted-text)] hover:text-[var(--text)] hover:bg-[var(--card)] transition flex items-center justify-center"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Light" : "Dark"}
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-md border border-theme text-[var(--muted-text)]"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light" : "Dark"}
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <button
            onClick={() => setOpen((s) => !s)}
            className="p-2 rounded-md border border-theme text-[var(--muted-text)]"
            aria-label="Toggle menu"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[var(--bg)]/90 backdrop-blur-md px-6 pb-4 border-t border-theme">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  onClick={() => setOpen(false)}
                  to={item.id}
                  spy={true}
                  smooth={true}
                  duration={600}
                  offset={-NAVBAR_HEIGHT}
                  activeClass="nav-active"
                  className="block px-3 py-2 rounded cursor-pointer text-[var(--muted-text)] hover:text-[var(--text)] hover:bg-[var(--card)] transition"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
