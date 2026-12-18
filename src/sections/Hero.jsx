import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiFileText, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { personalInfo } from "../data/personal";
import FallbackOrb from "../animations/FallbackEmeraldOrb";
import BlurText from "../animations/BlurText";
import ShinyText from "../animations/ShinyText";
import RotatingText from "../animations/RotatingText";
import StarBorder from "../animations/StarBorder";
import Magnet from "../animations/Magnet";
import useReducedMotion from "../hooks/useReducedMotion";

const WireframeGlobe3D = lazy(() => import("../animations/WireframeGlobe3D"));

export const Hero = () => {
  const reducedMotion = useReducedMotion();

  const socials = [
    { label: "GitHub", href: personalInfo.socials.github.url, icon: FaGithub },
    { label: "LinkedIn", href: personalInfo.socials.linkedin.url, icon: FaLinkedin },
    { label: "LeetCode", href: personalInfo.socials.leetcode.url, icon: SiLeetcode },
    { label: "Email", href: personalInfo.socials.email.url, icon: FiMail },
  ];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(`#${id}`, { offset: -72 });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Friendly Greeting Pill */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-ide-border bg-ide-surface px-4 py-1.5 text-sm font-medium text-ide-cyan">
              <span className="h-2 w-2 rounded-full bg-ide-green" />
              <span>{personalInfo.shinyBadge}</span>
            </div>

            {/* Name Heading with ShinyText */}
            <h1 className="text-4xl font-extrabold tracking-tight text-ide-text sm:text-6xl lg:text-7xl">
              <ShinyText text={personalInfo.name} speed={5} />
            </h1>

            {/* Rotating Roles */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-lg font-semibold text-ide-muted sm:text-2xl">
              <span>Building as a</span>
              <span className="rounded-xl border border-ide-border bg-ide-surface px-3.5 py-1 text-ide-cyan">
                <RotatingText texts={personalInfo.roles} rotationInterval={2800} />
              </span>
            </div>

            {/* Clear Intro Summary */}
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-ide-muted sm:text-lg">
              <BlurText text={personalInfo.oneLiner} delay={0.03} />
            </p>

            {/* Primary & Secondary CTAs (min 44px height) */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <StarBorder
                as="a"
                href="#projects"
                onClick={(e) => scrollToSection(e, "projects")}
                color="#22d3ee"
                className="min-h-[44px]"
              >
                <span className="inline-flex min-h-[24px] items-center gap-2">
                  <span>View Projects</span>
                  <FiArrowRight className="h-4 w-4 text-ide-cyan" />
                </span>
              </StarBorder>

              <a
                href="#resume"
                onClick={(e) => scrollToSection(e, "resume")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ide-border bg-ide-surface px-5 py-2.5 text-sm font-semibold text-ide-text transition-colors hover:border-ide-violet/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
              >
                <FiFileText className="h-4 w-4 text-ide-violet" />
                <span>View Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ide-border bg-ide-surface px-5 py-2.5 text-sm font-semibold text-ide-muted transition-colors hover:border-ide-cyan/50 hover:text-ide-text focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
              >
                <FiMail className="h-4 w-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons (44px touch targets with Magnet) */}
            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <Magnet key={label} padding={24} magnetStrength={3}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ide-border bg-ide-surface text-ide-muted transition-all hover:border-ide-violet/50 hover:text-ide-cyan hover:shadow-[0_0_20px_-6px_rgba(139,92,246,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </Magnet>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Lazy-loaded 3D Visual */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <Suspense fallback={<FallbackOrb />}>
              <WireframeGlobe3D />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
