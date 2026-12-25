import { personalInfo } from "./personal";

export const heroContent = {
  greeting: "Hello, world! I’m",
  name: `${personalInfo.name}.`,
  subtitle: personalInfo.shinyBadge,
  roles: personalInfo.roles,
  description: personalInfo.oneLiner,
  signOff: "Curious mind. Creative builder. Constant learner.",
  photo: {
    src: "/images/hero-rashika.jpg",
    alt: "Portrait of Rashika Shah, B.Tech Computer Science student and full-stack developer at KIIT",
    captionName: `${personalInfo.name}.`,
    captionMeta: "KIIT, 2024–2028",
  },
  ctas: [
    { label: "View Projects", href: "#projects", variant: "primary" },
    { label: "Resume ↗", href: personalInfo.resume.fileUrl, external: true, variant: "secondary" },
    { label: "Contact Me", href: "#contact", variant: "ghost" },
  ],
  socials: [
    { label: "GitHub", href: personalInfo.socials.github.url },
    { label: "LinkedIn", href: personalInfo.socials.linkedin.url },
    { label: "LeetCode", href: personalInfo.socials.leetcode.url },
    { label: "Email", href: personalInfo.socials.email.url },
  ],
  handmadeLabels: [
    {
      id: "luggage-tag",
      text: "Full-Stack Developer",
      styleType: "luggage",
    },
    {
      id: "washi-tape",
      text: "Backend Developer",
      styleType: "washi",
    },
    {
      id: "fabric-patch",
      text: "ML Enthusiast",
      styleType: "patch",
    },
    {
      id: "ink-stamp",
      text: "DSA Problem Solver",
      styleType: "stamp",
    },
  ],
};
