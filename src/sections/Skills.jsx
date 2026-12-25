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
import FadeContent from "../animations/FadeContent";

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

export const Skills = () => {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const currentCategory =
    skillCategories.find((c) => c.id === activeId) || skillCategories[0];

  return (
    <section
      id="skills"
      className="paper-grain relative z-10 bg-journal-sand py-20 pl-5 pr-9 sm:py-24 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="My tools of the trade."
        />

        <FadeContent>
          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-2.5"
          >
            {skillCategories.map((cat) => {
              const isSelected = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(cat.id)}
                  className={`min-h-[44px] border px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "border-journal-mocha bg-journal-mocha text-journal-cream"
                      : "border-journal-espresso bg-transparent text-journal-espresso hover:bg-journal-cream"
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          {/* Hanging Swinging Tags Clothesline */}
          <div
            key={currentCategory.id}
            className="mt-6 flex min-h-[220px] flex-wrap items-start gap-5 border-t-[3px] border-journal-mocha pt-0"
          >
            {currentCategory.skills.map((skill, i) => {
              const Icon = skillIconMap[skill] || FaCode;
              const lineHeight = 28 + (i % 3) * 26;
              const tilt = i % 2 === 0 ? "-3deg" : "3deg";

              return (
                <div
                  key={skill}
                  className="animate-swing origin-top text-center"
                >
                  <span
                    aria-hidden="true"
                    style={{ height: `${lineHeight}px` }}
                    className="mx-auto block w-[1px] bg-journal-mocha"
                  />
                  <span
                    style={{ transform: `rotate(${tilt})` }}
                    className="inline-flex items-center gap-2 bg-journal-paper px-4 py-2.5 text-sm font-semibold text-journal-espresso shadow-[2px_4px_10px_rgba(56,39,31,0.2)] transition-transform duration-200 hover:scale-105"
                  >
                    <Icon className="h-4 w-4 text-journal-mocha shrink-0" />
                    <span>{skill}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </FadeContent>
      </div>
    </section>
  );
};

export default Skills;
