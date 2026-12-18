import React, { useState, useEffect } from "react";
import {
  FiHome,
  FiUser,
  FiBriefcase,
  FiFolder,
  FiCpu,
  FiBarChart2,
  FiAward,
  FiFileText,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import Dock from "../animations/Dock";
import { personalInfo } from "../data/personal";

const navSections = [
  { id: "home", label: "Home", href: "#home", icon: <FiHome className="h-4 w-4" /> },
  { id: "about", label: "About", href: "#about", icon: <FiUser className="h-4 w-4" /> },
  { id: "experience", label: "Experience", href: "#experience", icon: <FiBriefcase className="h-4 w-4" /> },
  { id: "projects", label: "Projects", href: "#projects", icon: <FiFolder className="h-4 w-4" /> },
  { id: "skills", label: "Skills", href: "#skills", icon: <FiCpu className="h-4 w-4" /> },
  { id: "stats", label: "Profiles", href: "#stats", icon: <FiBarChart2 className="h-4 w-4" /> },
  { id: "achievements", label: "Achievements", href: "#achievements", icon: <FiAward className="h-4 w-4" /> },
  { id: "resume", label: "Resume", href: "#resume", icon: <FiFileText className="h-4 w-4" /> },
  { id: "contact", label: "Contact", href: "#contact", icon: <FiMail className="h-4 w-4" /> },
];

export const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const els = navSections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (window.__lenis) {
      window.__lenis.scrollTo(href, { offset: -72 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const dockItems = navSections.map((item) => ({
    ...item,
    onClick: (e) => handleNavigate(e, item.href),
  }));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-ide-border bg-ide-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Clean Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavigate(e, "#home")}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl px-1 text-base font-bold tracking-tight text-ide-text transition-colors hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-ide-violet to-ide-cyan text-xs font-extrabold text-white">
            RS
          </span>
          <span>{personalInfo.name}</span>
        </a>

        {/* Floating Dock on Desktop */}
        <div className="hidden lg:block">
          <Dock items={dockItems} activeId={activeId} />
        </div>

        {/* Right Resume CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#resume"
            onClick={(e) => handleNavigate(e, "#resume")}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ide-border bg-ide-surface px-4 py-2 text-sm font-semibold text-ide-text transition-colors hover:border-ide-violet/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
          >
            <FiFileText className="h-4 w-4 text-ide-cyan" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex min-h-[44px] min-w-[44px] lg:hidden items-center justify-center rounded-xl border border-ide-border bg-ide-surface p-2 text-ide-text hover:border-ide-violet/50 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
        >
          {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden overflow-hidden border-t border-ide-border bg-ide-surface/95 backdrop-blur-xl"
          >
            <div className="grid grid-cols-2 gap-2.5 px-4 py-4 sm:grid-cols-3">
              {navSections.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavigate(e, item.href)}
                    className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border-ide-violet/50 bg-ide-violet/15 text-ide-cyan"
                        : "border-ide-border bg-ide-bg/60 text-ide-muted hover:text-ide-text"
                    }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
