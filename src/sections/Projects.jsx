import React, { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink, FiInfo, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";
import SectionHeading from "../components/SectionHeading";
import TiltedCard from "../animations/TiltedCard";
import ElectricBorder from "../animations/ElectricBorder";
import FadeContent from "../animations/FadeContent";

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What I've Built"
          title="Projects"
          description="Selected full-stack and machine learning applications built for real-world reliability."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <FadeContent key={project.id} delay={index * 0.08}>
              <TiltedCard className="h-full" rotateAmplitude={6}>
                <ElectricBorder className="h-full">
                  <article className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-2xl font-bold text-ide-text">
                          {project.title}
                        </h3>
                        <span className="rounded-full border border-ide-border bg-ide-bg px-3 py-1 text-xs font-medium text-ide-muted">
                          {project.period}
                        </span>
                      </div>

                      {/* Concise one-line summary */}
                      <p className="mt-2.5 max-w-[65ch] text-base leading-relaxed text-ide-muted">
                        {project.subtitle}
                      </p>

                      {/* 3-4 primary tech chips */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-ide-border bg-ide-bg px-2.5 py-1 font-mono text-xs text-ide-cyan"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="rounded-lg border border-ide-border bg-ide-bg px-2.5 py-1 font-mono text-xs text-ide-subtle">
                            +{project.technologies.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Two obvious action buttons + View Details modal trigger */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-ide-border pt-5">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-ide-violet px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ide-violet/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan sm:flex-none"
                      >
                        <FiExternalLink className="h-4 w-4" />
                        <span>Live Demo</span>
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-4 py-2.5 text-sm font-semibold text-ide-text transition-colors hover:border-ide-cyan/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan sm:flex-none"
                      >
                        <FaGithub className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-ide-border bg-transparent px-4 py-2.5 text-sm font-medium text-ide-muted transition-colors hover:border-ide-violet/50 hover:text-ide-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan sm:ml-auto sm:w-auto"
                      >
                        <FiInfo className="h-4 w-4 text-ide-cyan" />
                        <span>Details</span>
                      </button>
                    </div>
                  </article>
                </ElectricBorder>
              </TiltedCard>
            </FadeContent>
          ))}
        </div>
      </div>

      {/* Accessible Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-ide-border bg-ide-surface p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-ide-border bg-ide-bg px-3 py-1 text-xs font-medium text-ide-cyan">
                    {selectedProject.period}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-3 text-2xl font-bold text-ide-text sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-base font-medium text-ide-violet">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-muted transition-colors hover:border-ide-cyan/50 hover:text-ide-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-ide-subtle">
                  Key Highlights
                </h4>
                <ul className="mt-3 max-w-[65ch] space-y-3">
                  {selectedProject.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-base leading-relaxed text-ide-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ide-cyan"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-ide-subtle">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-ide-border bg-ide-bg px-3 py-1 font-mono text-xs text-ide-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ide-border pt-5">
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-ide-violet px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ide-violet/90"
                >
                  <FiExternalLink className="h-4 w-4" />
                  <span>Live Demo</span>
                </a>

                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-5 py-2.5 text-sm font-semibold text-ide-text transition-colors hover:border-ide-cyan/50 hover:text-ide-cyan"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>View on GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
