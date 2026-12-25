import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { heroContent } from "../data/hero";
import useReducedMotion from "../hooks/useReducedMotion";

const socialIconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  LeetCode: SiLeetcode,
  Email: FiMail,
};

function HandmadeLabel({ item }) {
  if (item.styleType === "luggage") {
    return (
      <div
        tabIndex={0}
        className="group relative inline-flex flex-col items-center origin-top cursor-default focus:outline-none"
      >
        {/* String */}
        <span
          aria-hidden="true"
          className="block h-4 w-[1.5px] bg-journal-mocha"
        />
        {/* Tag body swings on hover/focus */}
        <span className="relative inline-flex items-center gap-2 rounded-sm border border-journal-mocha/70 bg-journal-paper px-3.5 py-1.5 text-xs font-semibold text-journal-espresso shadow-[2px_3px_8px_rgba(56,39,31,0.18)] transition-transform duration-300 ease-out origin-top group-hover:rotate-[5deg] group-focus-visible:rotate-[5deg]">
          {/* Punched hole */}
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full border border-journal-mocha bg-journal-bg"
          />
          <span>{item.text}</span>
        </span>
      </div>
    );
  }

  if (item.styleType === "washi") {
    return (
      <div
        tabIndex={0}
        className="group relative inline-block cursor-default self-end focus:outline-none"
      >
        <span
          className="relative inline-block px-4 py-1.5 text-xs font-semibold text-journal-espresso shadow-[1px_3px_6px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out -rotate-1 group-hover:-translate-y-1 group-hover:rotate-[-3deg] group-focus-visible:-translate-y-1 group-focus-visible:rotate-[-3deg]"
          style={{
            backgroundColor: "var(--j-washi)",
            clipPath:
              "polygon(4px 0%, calc(100% - 3px) 0%, 100% 25%, calc(100% - 4px) 50%, 100% 75%, calc(100% - 3px) 100%, 3px 100%, 0% 75%, 4px 50%, 0% 25%)",
          }}
        >
          {item.text}
        </span>
      </div>
    );
  }

  if (item.styleType === "patch") {
    return (
      <div
        tabIndex={0}
        className="group relative inline-block cursor-default self-end focus:outline-none"
      >
        <span className="inline-block rounded-md bg-journal-paper p-1 shadow-[2px_3px_8px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out rotate-1 group-hover:-translate-y-0.5 group-hover:rotate-0 group-focus-visible:-translate-y-0.5 group-focus-visible:rotate-0">
          <span className="block rounded-[4px] border border-dashed border-journal-mocha px-3 py-1 text-xs font-semibold text-journal-espresso">
            {item.text}
          </span>
        </span>
      </div>
    );
  }

  // Ink stamp
  return (
    <div
      tabIndex={0}
      className="group relative inline-block cursor-default self-end focus:outline-none"
    >
      <span className="inline-block rounded-sm border-2 border-journal-mocha/85 bg-journal-paper/60 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-journal-mocha shadow-[1px_2px_0_rgba(114,81,61,0.2)] transition-transform duration-200 ease-out -rotate-2 group-hover:scale-[0.96] group-hover:rotate-0 group-focus-visible:scale-[0.96] group-focus-visible:rotate-0">
        {item.text}
      </span>
    </div>
  );
}

export const Hero = () => {
  const reducedMotion = useReducedMotion();

  const scrollToSection = (e, href) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(href, { offset: -56 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="paper-grain relative flex items-center bg-journal-bg pt-24 pb-12 pl-5 pr-10 sm:pt-28 sm:pb-16 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction (always first on mobile) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <p className="font-hand text-2xl font-semibold text-journal-mocha sm:text-3xl">
              {heroContent.greeting}
            </p>

            <h1 className="mt-1 font-serif text-5xl font-bold tracking-tight text-journal-espresso sm:text-7xl lg:text-[5.25rem]">
              {heroContent.name}
            </h1>

            <h2 className="mt-3 font-serif text-2xl font-semibold italic text-journal-mocha sm:text-3xl">
              {heroContent.subtitle}
            </h2>

            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-journal-espresso sm:text-[17px]">
              {heroContent.description}
            </p>

            <p className="mt-3 font-hand text-2xl font-semibold text-journal-mocha">
              {heroContent.signOff}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {heroContent.ctas.map((cta) => {
                if (cta.variant === "primary") {
                  return (
                    <a
                      key={cta.label}
                      href={cta.href}
                      onClick={(e) => scrollToSection(e, cta.href)}
                      className="inline-flex min-h-[44px] items-center gap-2 border border-journal-espresso bg-journal-espresso px-5 py-2.5 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha"
                    >
                      <span>{cta.label}</span>
                      <FiArrowRight className="h-4 w-4" />
                    </a>
                  );
                }

                if (cta.external) {
                  return (
                    <a
                      key={cta.label}
                      href={cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-journal-paper px-5 py-2.5 text-sm font-semibold text-journal-espresso transition-colors hover:bg-journal-sand"
                    >
                      <span>{cta.label}</span>
                      <FiArrowUpRight className="h-4 w-4" />
                    </a>
                  );
                }

                return (
                  <a
                    key={cta.label}
                    href={cta.href}
                    onClick={(e) => scrollToSection(e, cta.href)}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-journal-mocha bg-transparent px-5 py-2.5 text-sm font-semibold text-journal-espresso transition-colors hover:bg-journal-sand"
                  >
                    <span>{cta.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {heroContent.socials.map((social) => {
                const Icon = socialIconMap[social.label] || FiMail;
                const isMail = social.href.startsWith("mailto:");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center border border-journal-mocha/70 bg-journal-paper text-journal-espresso transition-colors hover:bg-journal-sand"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: 3D Framed Polaroid Portrait & 4 Handmade Labels */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col items-center lg:col-span-5 lg:items-end"
            style={{ perspective: 1000 }}
          >
            <div className="w-full max-w-[330px]">
              {/* 3D Polaroid Frame */}
              <motion.figure
                whileHover={
                  reducedMotion
                    ? undefined
                    : { rotateX: 4, rotateY: -6, rotateZ: 0, y: -4, scale: 1.02 }
                }
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                style={{ transformStyle: "preserve-3d" }}
                className="journal-polaroid rotate-[2deg]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-journal-sand">
                  <img
                    src={heroContent.photo.src}
                    alt={heroContent.photo.alt}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 text-center">
                  <span className="font-hand text-2xl font-semibold text-journal-mocha">
                    {heroContent.photo.captionName}{" "}
                  </span>
                  <span className="font-mono text-xs text-journal-mocha">
                    {heroContent.photo.captionMeta}
                  </span>
                </figcaption>
              </motion.figure>

              {/* 4 Handmade Interactive Labels below the photo */}
              <div
                aria-label="Core specialties"
                className="mt-6 flex flex-wrap items-end justify-center gap-3.5 lg:justify-start"
              >
                {heroContent.handmadeLabels.map((label) => (
                  <HandmadeLabel key={label.id} item={label} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
