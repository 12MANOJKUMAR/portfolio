// src/pages/Home.jsx
import React from "react";
import { Element } from "react-scroll";
import Hero from "../Components/Home/Hero";
import About from "./About";
import Projects from "./Projects";
import Experience from "./Experience";
import Skills from "./Skills";
import Contact from "./Contact";
import ParticlesBackground from "../Components/ParticlesBackground";
import BackgroundGlow from "../Components/BackgroundGlow";

const Home = ({ isDark }) => {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      <BackgroundGlow />
      <ParticlesBackground isDark={isDark} />

      {/* Hero */}
      <Element name="hero">
        <header className="relative">
          <Hero />
        </header>
      </Element>

      {/* Sentinel to detect end of hero for navbar background switch */}
      <div id="hero-sentinel" className="h-1 w-full" />

      {/* About */}
      <Element name="about">
        <section>
          <About />
        </section>
      </Element>

      {/* Projects */}
      <Element name="projects">
        <section>
          <Projects />
        </section>
      </Element>

      {/* Experience */}
      <Element name="experience">
        <section>
          <Experience />
        </section>
      </Element>

      {/* Skills */}
      <Element name="skills">
        <section>
          <Skills />
        </section>
      </Element>

      {/* Contact */}
      <Element name="contact">
        <section>
          <Contact />
        </section>
      </Element>
    </div>
  );
};

export default Home;
