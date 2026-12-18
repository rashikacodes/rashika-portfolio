import React from "react";
import { FiArrowUp, FiMail } from "react-icons/fi";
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
    <footer className="relative z-10 border-t border-ide-border bg-ide-surface/80">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <p className="text-base font-bold text-ide-text">
              {personalInfo.name}
            </p>
            <p className="mt-0.5 text-sm text-ide-subtle">
              © {year} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-muted transition-colors hover:border-ide-violet/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Scroll back to top"
              className="ml-1 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-4 py-2 text-sm font-medium text-ide-muted transition-colors hover:border-ide-cyan/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
            >
              <FiArrowUp className="h-4 w-4" />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
