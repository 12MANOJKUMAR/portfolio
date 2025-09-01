// src/pages/About.jsx
import React from "react";
import { FaGraduationCap, FaCode, FaWrench, FaHeart, FaTrophy } from "react-icons/fa";

const About = () => {

  const frontend = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind", "Bootstrap"];

  const backend = ["Node.js", "Express", "MongoDB", "SQL", "JavaScript", "Linux"];
 
  const devTools = ["Git", "GitHub", "VS Code", "Postman"];
 
  const coreSubjects = ["Data Structures", "Algorithms", "Database Systems", "Operating Systems", "Computer Networks","OOPS"];
  
  const cloudDesign = ["Firebase", "Vercel", "Netlify", "Render"]

  return (
    <div className="flex items-center justify-center px-6 py-8">
      <div className="max-w-7xl w-full">
        <h2 className="text-4xl font-bold mb-12 text-center">Education & Skills</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {/* Education */}
          <div className="card-bg border border-theme rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-all">
                <FaGraduationCap className="text-2xl text-blue-500" />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold mb-2 text-blue-500">Academic Background</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 rounded-lg card-bg">
                    <div className="font-medium">Bachelor of Technology</div>
                    <div className="text-xs muted-text">Information Technology <i>(Gpa: 8.99)</i></div>
                    <div className="text-xs muted-text">MMMUT GKP, (2022 - 2026)</div>
                  </div>
                  <div className="p-2 rounded-lg card-bg">
                    <div className="font-medium">Higher Secondary</div>
                    <div className="text-xs muted-text">Science Stream</div>
                    <div className="text-xs muted-text">Murari Inter College Sahajanwa, (2019 - 2021)</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-2 text-blue-500">Core Subjects</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {coreSubjects.map((subject, index) => (
                    <div key={index} className="p-1 rounded card-bg ">• {subject}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Development Skills */}
          <div className="card-bg border border-theme rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-all">
                <FaCode className="text-2xl text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold">Development Skills</h3>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {/* Frontend */}
              <div>
                <h4 className="text-sm font-semibold mb-3 text-purple-500">Frontend</h4>
                <div className="space-y-2 text-xs">
                  {frontend.map((tech, idx)=>(<span  key ={idx} className="px-3 py-2 rounded-lg border  border-purple-300/40 flex justify-center items-center bg-purple-500/10 ">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div>
                <h4 className="text-sm font-semibold mb-3 text-purple-500">Backend</h4>
                <div className="space-y-2 text-xs">
                  {backend.map((tech, idx)=>(<span className="px-3 py-2 rounded-lg border  border-purple-300/40 bg-purple-500/10 flex justify-center items-center">{tech}</span>))}
                </div>
              </div>
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="card-bg border border-theme rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-all">
                <FaWrench className="text-2xl text-emerald-500" />
              </div>
              <h3 className="text-xl font-semibold">Tools & Technologies</h3>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {/* Dev Tools */}
              <div>
                <h4 className="text-sm font-semibold mb-3 text-emerald-500">Development Tools</h4>
                <div className="space-y-2 text-xs">
                  {devTools.map((tool, idx)=><span className="px-3 py-2 rounded-lg border border-emerald-300/40 bg-emerald-500/10 flex justify-center items-center">{tool}</span>)}
                </div>
              </div>

              {/* Cloud & Design */}
              <div>
                <h4 className="text-sm font-semibold mb-3 text-emerald-500">Cloud & Design</h4>
                <div className="space-y-2 text-xs">
                  {cloudDesign.map((tool,idx)=>(<span className="px-3 py-2 rounded-lg border border-emerald-300/40 bg-emerald-500/10 flex justify-center items-center">{tool}</span>))}
                </div>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="card-bg border border-theme rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-pink-500/10 group-hover:bg-pink-500/20 transition-all">
                <FaHeart className="text-2xl text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold">Interests</h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                "Web Development",
                "UI/UX Design",
                "Open Source",
                "Problem Solving",
                "Technical Writing",
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-3 py-1 rounded-full text-xs border border-pink-300/40 bg-pink-500/10 hover:bg-pink-500/20 transition-all"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="card-bg border border-theme rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-amber-500/10 group-hover:bg-amber-500/20 transition-all">
                <FaTrophy className="text-2xl text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold">Achievements</h3>
            </div>

            <div className="grid grid-cols-1 gap-2 text-sm">
              {[
                "AIR 11 (Top 2%) in NPTEL Computer Vision (IIT Kharagpur)",
                "Solved 280+ problems on LeetCode (max rating 1516)",
                "2* coder at Codechef ",
              
              ].map((text) => (
                <div key={text} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
