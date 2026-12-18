import React from "react";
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
import { FiCpu, FiLayers, FiTerminal, FiServer, FiDatabase, FiTool } from "react-icons/fi";
import { skillCategories } from "../data/skills";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import LogoLoop from "../animations/LogoLoop";
import FadeContent from "../animations/FadeContent";

const categoryIconMap = {
  languages: FiTerminal,
  "dsa-oop": FiCpu,
  "web-backend": FiLayers,
  "ml-ds": FaBrain,
  databases: FiDatabase,
  "tools-platforms": FiTool,
};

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

const marqueeLogos = [
  { name: "Java", icon: FaJava },
  { name: "JavaScript", icon: FaJs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Python", icon: FaPython },
  { name: "React.js", icon: FaReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express.js", icon: SiExpress },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PyTorch", icon: SiPytorch },
  { name: "Hugging Face", icon: SiHuggingface },
  { name: "Git", icon: FaGitAlt },
  { name: "Vercel", icon: SiVercel },
];

export const Skills = () => {
  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills"
          description="Languages, frameworks, machine learning tools, databases, and platforms I work with."
        />

        {/* Smooth infinite tech icon marquee */}
        <FadeContent className="mb-10">
          <LogoLoop items={marqueeLogos} />
        </FadeContent>

        {/* Grouped Skill Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const CatIcon = categoryIconMap[category.id] || FiTerminal;
            return (
              <FadeContent key={category.id} delay={idx * 0.05}>
                <SpotlightCard className="h-full">
                  <div className="flex items-center justify-between border-b border-ide-border pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-cyan">
                        <CatIcon className="h-4 w-4" />
                      </span>
                      <h3 className="text-lg font-bold text-ide-text">
                        {category.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-ide-border bg-ide-bg px-2.5 py-0.5 text-xs font-medium text-ide-subtle">
                      {category.skills.length}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = skillIconMap[skill] || FaCode;
                      return (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-ide-border bg-ide-bg/80 px-2.5 py-1.5 font-mono text-xs text-ide-text/90 transition-colors hover:border-ide-cyan/50 hover:text-ide-cyan"
                        >
                          <SkillIcon className="h-3.5 w-3.5 text-ide-violet shrink-0" />
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </FadeContent>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
