import React, { useState } from "react";
import {
  FaJava,
  FaJs,
  FaPython,
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaBrain,
  FaCode,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiTailwindcss,
  SiSocketdotio,
  SiJsonwebtokens,
  SiScikitlearn,
  SiPytorch,
  SiHuggingface,
  SiPostgresql,
  SiMongodb,
  SiFirebase,
  SiPostman,
  SiVercel,
  SiLeaflet,
} from "react-icons/si";
import { FiCpu, FiLayers, FiServer, FiTool } from "react-icons/fi";
import { skillCategories } from "../data/skills";
import SectionHeading from "../components/SectionHeading";
import FolderFloat from "../components/FolderFloat";

const skillIconMap = {
  Java: FaJava,
  JavaScript: FaJs,
  TypeScript: SiTypescript,
  Python: FaPython,
  C: FaCode,
  "React.js": FaReact,
  "Next.js": SiNextdotjs,
  "Node.js": FaNodeJs,
  "Express.js": SiExpress,
  "Tailwind CSS": SiTailwindcss,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  "REST APIs": FiServer,
  WebSockets: FiServer,
  "Socket.IO": SiSocketdotio,
  "JWT Authentication": SiJsonwebtokens,
  "Machine Learning": FaBrain,
  "Deep Learning": FaBrain,
  NLP: FaBrain,
  "scikit-learn": SiScikitlearn,
  PyTorch: SiPytorch,
  "Hugging Face": SiHuggingface,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  "Firebase Realtime Database": SiFirebase,
  Git: FaGitAlt,
  GitHub: FaGithub,
  Postman: SiPostman,
  Vercel: SiVercel,
  "Leaflet.js": SiLeaflet,
  Mappls: FiLayers,
  Agile: FiCpu,
  SDLC: FiTool,
  "Data Structures & Algorithms": FaCode,
  "Object-Oriented Design": FaCode,
  "Problem Solving": FaDatabase,
};

const scatterLayout = [
  { rotate: -4, offsetClass: "sm:translate-y-1", delay: 0 },
  { rotate: 3, offsetClass: "sm:translate-y-4", delay: 0.6 },
  { rotate: -3, offsetClass: "sm:-translate-y-1", delay: 1.2 },
  { rotate: 4, offsetClass: "sm:translate-y-2", delay: 0.4 },
  { rotate: -3, offsetClass: "sm:-translate-y-1", delay: 1.0 },
  { rotate: 3, offsetClass: "sm:translate-y-3", delay: 1.6 },
];

// Keep popped-out skill clusters inside viewport & clear of the right railway track
const getClusterAlignClass = (idx) => {
  const smAlign =
    idx % 2 === 0
      ? "sm:left-0 sm:right-auto sm:translate-x-0"
      : "sm:left-auto sm:right-0 sm:translate-x-0";
  const lgCol = idx % 3;
  const lgAlign =
    lgCol === 0
      ? "lg:left-0 lg:right-auto lg:translate-x-0"
      : lgCol === 1
      ? "lg:left-1/2 lg:right-auto lg:-translate-x-1/2"
      : "lg:left-auto lg:right-0 lg:translate-x-0";

  return `left-1/2 -translate-x-1/2 ${smAlign} ${lgAlign}`;
};

export const Skills = () => {
  const [activeFolderId, setActiveFolderId] = useState(null);

  return (
    <section
      id="skills"
      className="paper-grain relative z-10 bg-journal-sand py-10 pl-5 pr-12 sm:py-14 sm:pl-[6vw] sm:pr-[9vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="My tools of the trade." />

        <div className="grid grid-cols-1 items-center gap-x-6 gap-y-10 pt-6 pb-2 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const itemsWithIcons = category.skills.map((skill) => ({
              name: skill,
              icon: skillIconMap[skill] || FaCode,
            }));
            const placement = scatterLayout[idx % scatterLayout.length];
            const isThisOpen = activeFolderId === category.id;

            return (
              <div
                key={category.id}
                className={`relative flex justify-center ${placement.offsetClass} ${
                  isThisOpen ? "z-50" : "z-10"
                }`}
              >
                <FolderFloat
                  items={itemsWithIcons}
                  label={category.title}
                  sublabel={`${category.skills.length} ${
                    category.skills.length === 1 ? "skill" : "skills"
                  }`}
                  clusterAlignClass={getClusterAlignClass(idx)}
                  isAnyOpen={activeFolderId !== null}
                  isOpenExternal={isThisOpen}
                  onOpenChange={(open) =>
                    setActiveFolderId(open ? category.id : null)
                  }
                  physics
                  drift={0.6}
                  width={236}
                  height={152}
                  radius={14}
                  flapAngle={40}
                  restAngle={12}
                  openDuration={460}
                  stagger={35}
                  bounce={0.32}
                  baseRotate={placement.rotate}
                  floatDelay={placement.delay}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
