import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { personalInfo } from "../data/personal";
import ThemeLampButton from "./ThemeLampButton";

const navLinks = [
  { id: "about", label: "About", href: "#about" },
  { id: "education", label: "Education", href: "#education" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "coding", label: "Coding", href: "#coding" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const Navbar = ({ theme, onToggleTheme }) => {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = ["home", ...navLinks.map((l) => l.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (window.__lenis) {
      window.__lenis.scrollTo(href, { offset: -56 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-journal-caramel/60 bg-journal-cream/95 transition-colors duration-300">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-8"
      >
        {/* Brand: RS. */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="inline-flex min-h-[44px] items-center font-serif text-xl font-bold tracking-tight text-journal-espresso transition-colors hover:text-journal-mocha"
        >
          RS.
        </a>

        {/* Desktop Links + Lamp Switch + Direct Resume Button */}
        <div className="hidden lg:flex items-center gap-4 text-[15px] font-medium text-journal-espresso">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`inline-flex min-h-[40px] items-center border-b-2 transition-colors ${
                  isActive
                    ? "border-journal-caramel font-semibold text-journal-espresso"
                    : "border-transparent text-journal-mocha hover:text-journal-espresso"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <div className="ml-2 flex items-center gap-3">
            <ThemeLampButton theme={theme} onToggle={onToggleTheme} />

            <a
              href={personalInfo.resume.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-journal-espresso px-4 py-2 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha"
            >
              <span>Resume</span>
              <FiArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Mobile Actions: Lamp Switch + Direct Resume + Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeLampButton theme={theme} onToggle={onToggleTheme} />

          <a
            href={personalInfo.resume.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 border border-journal-espresso bg-journal-espresso px-3 py-2 text-xs font-semibold text-journal-cream"
          >
            <span>Resume</span>
            <FiArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-journal-mocha bg-journal-paper text-journal-espresso"
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-journal-caramel/50 bg-journal-cream px-5 py-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex min-h-[44px] items-center justify-center border px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "border-journal-espresso bg-journal-sand font-semibold text-journal-espresso"
                      : "border-journal-caramel/60 bg-journal-paper text-journal-mocha"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
