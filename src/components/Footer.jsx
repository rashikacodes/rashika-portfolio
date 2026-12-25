import React from "react";
import { FiArrowUp, FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { personalInfo } from "../data/personal";

export const Footer = () => {
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", href: personalInfo.socials.github.url, icon: FaGithub },
    { label: "LinkedIn", href: personalInfo.socials.linkedin.url, icon: FaLinkedin },
    { label: "LeetCode", href: personalInfo.socials.leetcode.url, icon: SiLeetcode },
    { label: "Email", href: personalInfo.socials.email.url, icon: FiMail },
  ];

  const handleBackToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative z-10 border-t border-journal-caramel bg-journal-cream px-5 py-8 pr-10 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <p className="font-serif text-xl font-bold text-journal-espresso">
            {personalInfo.name}
          </p>
          <p className="mt-1 font-mono text-xs text-journal-mocha">
            © {year} • Built with React, Vite &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="inline-flex h-11 w-11 items-center justify-center border border-journal-mocha bg-journal-paper text-journal-espresso transition-colors hover:bg-journal-sand"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}

          <a
            href={personalInfo.resume.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-journal-espresso px-4 py-2 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha"
          >
            <span>Resume</span>
            <FiArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-mocha bg-journal-paper px-4 py-2 text-sm font-semibold text-journal-espresso transition-colors hover:bg-journal-sand"
          >
            <FiArrowUp className="h-4 w-4" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
